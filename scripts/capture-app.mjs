/**
 * Captures real screens from the running web_app into
 * public/images/app/*.webp for use in marketing components.
 *
 *   APP_URL=http://localhost:5174 ACCESS_TOKEN=<jwt> node scripts/capture-app.mjs
 *
 * ACCESS_TOKEN: a live access token — signs in by intercepting the app's
 * session-restore call (POST /auth/refresh-token) so no credentials/OTP are
 * needed. Without it the script falls back to the mock demo account
 * (demo@example.com / Password123! + OTP 123456 — needs a mock-mode server).
 * THEME=dark|light (default dark).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const APP = process.env.APP_URL ?? 'http://localhost:5174'
const TOKEN = process.env.ACCESS_TOKEN ?? null
const THEME = process.env.THEME ?? 'dark'
const DARK = THEME !== 'light'
/** Output suffix — the light pass writes `<name>-light.webp`. */
const SUFFIX = process.env.SUFFIX ?? ''
const OUT = fileURLToPath(new URL('../public/images/app/', import.meta.url))
const DESKTOP = { width: 1440, height: 900 }
const PHONE = { width: 390, height: 844 }

/** Full-viewport shot → webp. `full` captures the whole scroll height. */
async function shot(page, name, { full = false, quality = 84 } = {}) {
  name += SUFFIX
  const png = await page.screenshot({ fullPage: full, type: 'png' })
  const img = sharp(png)
  const meta = await img.metadata()
  // Keep marketing shots light: cap height so tall pages don't ship 2MB webps.
  const maxH = full ? 2400 : meta.height
  if (full && meta.height > maxH) {
    img.extract({ left: 0, top: 0, width: meta.width, height: maxH })
  }
  await img.webp({ quality }).toFile(`${OUT}${name}.webp`)
  console.log(`  ✓ ${name}.webp (${meta.width}×${Math.min(meta.height, maxH)})`)
}

async function settle(page, ms = 1400) {
  try {
    await page.waitForLoadState('networkidle', { timeout: 8000 })
  } catch {
    /* picsum latency — fine */
  }
  await page.waitForTimeout(ms)
}

/** goto with one retry — the dev server occasionally stalls a navigation. */
async function goto(page, url) {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' })
  } catch {
    await page.goto(url, { waitUntil: 'domcontentloaded' })
  }
}

/** Wait until the page's main region renders real content (skeletons are
 * invisible in shots). App screens gate on a wallet/session restore that can
 * take several seconds under mock latency. */
async function waitForContent(page, sel = 'main') {
  try {
    await page.waitForFunction(
      (s) => {
        const el = document.querySelector(s)
        if (!el) return false
        if (el.querySelector('[aria-busy="true"]')) return false
        // Skeletons use motion-safe:animate-pulse — wait for real content.
        if (el.querySelector('.animate-pulse')) return false
        return (el.innerText ?? '').trim().length > 20
      },
      sel,
      { timeout: 35000 },
    )
  } catch {
    /* page may legitimately be sparse — shoot anyway */
  }
  await settle(page, 600)
}

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch()

  // ---------- authed app screens ----------
  const ctx = await browser.newContext({
    viewport: DESKTOP,
    deviceScaleFactor: 1.5,
    colorScheme: DARK ? 'dark' : 'light',
  })
  await ctx.addInitScript(({ theme, useToken }) => {
    localStorage.setItem('gs.theme', theme)
    if (useToken) {
      // Any value marks a session; the refresh call below is intercepted
      // and answered with the real access token.
      localStorage.setItem('gs.rt', 'capture-refresh')
    } else {
      // Seed 'demo' once: the scenario pin reseeds on EVERY boot, which would
      // wipe the refresh tokens issued by sign-in on the next navigation.
      if (sessionStorage.getItem('gs.seeded')) {
        localStorage.removeItem('gs.scenario')
      } else {
        localStorage.setItem('gs.scenario', 'demo')
        localStorage.removeItem('gitshop.mock-db')
        sessionStorage.setItem('gs.seeded', '1')
      }
    }
  }, { theme: THEME, useToken: !!TOKEN })
  const page = await ctx.newPage()

  if (TOKEN) {
    // Answer session restore + rotation with a REAL token: decode the JWT,
    // and when it is stale do a genuine /auth/refresh-token rotation against
    // the backend (persisting the rotated pair so the watcher stays valid).
    const sessionFile = fileURLToPath(new URL('.capture-session.json', import.meta.url))
    const fpFile = fileURLToPath(new URL('.capture-fp', import.meta.url))
    const API = process.env.API_URL ?? 'https://backend.gitshop.co/api/v1'
    let fp = 'capture-device'
    try { fp = (await readFile(fpFile, 'utf8')).trim() } catch { /* default */ }
    let rotating = null
    const liveToken = async () => {
      const s = JSON.parse(await readFile(sessionFile, 'utf8'))
      try {
        const exp = JSON.parse(atob(s.accessToken.split('.')[1])).exp * 1000
        if (Date.now() < exp - 60_000) return s.accessToken
      } catch { /* undecodable — fall through to refresh */ }
      rotating ??= (async () => {
        let rt = s.refreshToken
        for (let attempt = 0; attempt < 2; attempt++) {
          const r = await fetch(`${API}/auth/refresh-token`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-device-fingerprint': fp },
            body: JSON.stringify({ refresh_token: rt }),
          })
          const j = await r.json().catch(() => ({}))
          if (r.ok) {
            const cur = JSON.parse(await readFile(sessionFile, 'utf8'))
            cur.accessToken = j.data.access_token
            if (j.data.refresh_token) cur.refreshToken = j.data.refresh_token
            await writeFile(sessionFile, JSON.stringify(cur, null, 2))
            return cur.accessToken
          }
          // The keep-alive watcher may have rotated between our read and
          // this POST — re-read the file and retry once with the new pair.
          const cur = JSON.parse(await readFile(sessionFile, 'utf8')).catch(() => null)
          if (attempt === 0 && cur?.refreshToken && cur.refreshToken !== rt) {
            rt = cur.refreshToken
            continue
          }
          throw new Error(`refresh → ${r.status}`)
        }
      })().finally(() => { rotating = null })
      return rotating
    }
    await page.route('**/auth/refresh-token', async (route) => {
      try {
        const token = await liveToken()
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            message: 'access token refreshed successfully',
            data: { access_token: token, refresh_token: 'capture-refresh' },
          }),
        })
      } catch (e) {
        console.log('  ! token refresh failed:', e.message)
        await route.fulfill({ status: 401, body: '{}' })
      }
    })
    console.log('injecting session (ACCESS_TOKEN)…')
  } else {
    console.log('signing in (mock demo)…')
    await goto(page, `${APP}/sign-in`)
    await settle(page, 800)
    await page.getByLabel(/email/i).fill('demo@example.com')
    await page.getByLabel(/password/i).first().fill('Password123!')
    await page.getByRole('button', { name: /sign in|continue|log in/i }).first().click()
    await settle(page)
    // OTP screen — wait for the six-box input, then type (auto-advance)
    // or fill each digit box.
    try {
      await page.waitForSelector('input[aria-label^="Digit"]', { timeout: 10000 })
      const boxes = page.locator('input[aria-label^="Digit"]')
      await boxes.first().click()
      await page.keyboard.type('123456')
      await page.waitForTimeout(600)
      // If auto-advance didn't distribute, fill the boxes individually.
      const first = await boxes.first().inputValue()
      if ((await boxes.nth(5).inputValue()) === '' && first !== '') {
        const digits = ['1', '2', '3', '4', '5', '6']
        for (let i = 0; i < 6; i += 1) await boxes.nth(i).fill(digits[i])
      }
    } catch {
      console.log('  ! OTP inputs not found — continuing anyway')
    }
    await page
      .waitForURL((u) => !u.pathname.includes('otp') && !u.pathname.includes('sign-in'), {
        timeout: 15000,
      })
      .catch(() => {})
    await settle(page, 2000)
    console.log('  post-auth url:', page.url())
  }

  const appShots = [
    ['/', 'app-dashboard'],
    ['/repos', 'app-repos'],
    ['/stores', 'app-stores'],
    ['/orders', 'app-orders'],
    ['/wallet', 'app-wallet'],
    ['/explore', 'app-explore'],
    ['/storefront', 'app-storefront-settings'],
  ]
  for (const [path, name] of appShots) {
    console.log(`capturing ${path}…`)
    await goto(page, `${APP}${path}`)
    await waitForContent(page)
    if (name === 'app-storefront-settings') {
      // The storefront link input renders the dev origin — swap to prod.
      await page.evaluate(() => {
        for (const el of document.querySelectorAll('input, [readonly]')) {
          const v = 'value' in el ? el.value : el.textContent
          if (v && v.includes('localhost')) {
            const next = v.replace(/https?:\/\/localhost:\d+/g, 'https://gitshop.co')
            if ('value' in el) el.value = next
            else el.textContent = next
          }
        }
        for (const el of document.querySelectorAll('*')) {
          if (el.children.length === 0 && el.textContent?.includes('localhost')) {
            el.textContent = el.textContent.replace(/localhost:\d+/g, 'gitshop.co')
          }
        }
      })
      await page.waitForTimeout(300)
    }
    await shot(page, name)
  }

  // Repo detail — navigate straight to the first repo card's href (click
  // targets in card menus can win over the card link). REPO_ID falls back to
  // a direct URL when the account has no repos of its own.
  console.log('capturing repo detail…')
  await goto(page, `${APP}/repos`)
  await waitForContent(page)
  try {
    let href = null
    try {
      await page.waitForSelector('a[href*="/repos/"]', { timeout: 8000 })
      href = await page.locator('a[href*="/repos/"]').first().getAttribute('href')
    } catch { /* fall through to REPO_ID */ }
    href ??= process.env.REPO_ID ? `/repos/${process.env.REPO_ID}` : null
    if (!href) throw new Error('no href')
    await goto(page, `${APP}${href}`)
    // Wait for the tab bar — the "Cannot open this repo" state fires while
    // the session is still restoring after a cold goto.
    try {
      await page.waitForFunction(
        () => (document.querySelector('main')?.innerText ?? '').includes('Products'),
        { timeout: 15000 },
      )
    } catch {
      /* reload once — session restore may have raced the repo fetch */
      await page.reload({ waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(3000)
    }
    await waitForContent(page)
    await shot(page, 'app-repo-detail')
  } catch {
    console.log('  ! no repo link found — skipped')
  }

  // ---------- buyer storefront (public) ----------
  const SLUG = process.env.STORE_SLUG ?? 'second-look-supply'
  const sfShots = [
    [`/store.html/${SLUG}`, 'store-home'],
    [`/store.html/${SLUG}/products`, 'store-products'],
  ]
  for (const [path, name] of sfShots) {
    console.log(`capturing ${path}…`)
    await goto(page, `${APP}${path}`)
    await waitForContent(page, 'body')
    await settle(page, 1200)
    await shot(page, name, { full: true })
  }

  // Product detail — first product link on the all-products page.
  await goto(page, `${APP}/store.html/${SLUG}/products`)
  await waitForContent(page, 'body')
  await settle(page, 1200)
  try {
    await page.waitForSelector('a[href*="/p/"]', { timeout: 8000 })
    await page.locator('a[href*="/p/"]').first().click()
    await settle(page, 1800)
    await shot(page, 'store-product', { full: true })
  } catch {
    console.log('  ! no product link found — skipped')
  }
  await ctx.close()

  // Phone storefront + order tracking.
  const mob = await browser.newContext({
    viewport: PHONE,
    deviceScaleFactor: 2,
    colorScheme: DARK ? 'dark' : 'light',
    isMobile: true,
    hasTouch: true,
  })
  await mob.addInitScript(({ theme, useToken }) => {
    localStorage.setItem('gs.theme', theme)
    if (useToken) return
    if (sessionStorage.getItem('gs.seeded')) {
      localStorage.removeItem('gs.scenario')
    } else {
      localStorage.setItem('gs.scenario', 'demo')
      localStorage.removeItem('gitshop.mock-db')
      sessionStorage.setItem('gs.seeded', '1')
    }
  }, { theme: THEME, useToken: !!TOKEN })
  const mp = await mob.newPage()
  console.log('capturing phone storefront…')
  await goto(mp, `${APP}/store.html/${SLUG}`)
  await settle(mp, 1800)
  await shot(mp, 'store-home-mobile', { full: true })

  const orderRef = process.env.ORDER_REF ?? (TOKEN ? null : 'GS-300101')
  const orderEmail = process.env.ORDER_EMAIL ?? 'shopper1@example.com'
  if (orderRef) {
    console.log('capturing order tracking…')
    // Tracking is email-gated: mint a token via the public lookup endpoint,
    // then land on /order/<ref>?token=… directly — deterministic under
    // parallel-context latency (the visible form needs store+order queries).
    await goto(mp, `${APP}/store.html/${SLUG}`)
    await settle(mp, 1200)
    const token = await mp.evaluate(
      async ([ref, email]) => {
        const r = await fetch('/api/v1/public/orders/lookup', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ ref, email }),
        })
        const j = await r.json().catch(() => null)
        return j?.data?.tracking_token ?? null
      },
      [orderRef, orderEmail],
    )
    await goto(
      mp,
      `${APP}/store.html/${SLUG}/order/${orderRef}${token ? `?token=${token}` : ''}`,
    )
    await waitForContent(mp, 'body')
    await settle(mp, 1200)
    await shot(mp, 'store-order-mobile', { full: true })
  } else {
    console.log('skipping order tracking (no ORDER_REF)')
  }

  await mob.close()
  await browser.close()
  console.log('done → public/images/app/')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
