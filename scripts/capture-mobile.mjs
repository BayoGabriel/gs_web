/**
 * Captures real screens from the mobile app (gitshopapp on expo-web) into
 * public/images/app/mobile-*.webp.
 *
 *   APP_URL=http://localhost:8087 node scripts/capture-mobile.mjs
 *
 * Reads .capture-session.json (written by mint-session.mjs) and injects it
 * as AsyncStorage `gs.session` — same store shape the native app uses.
 * THEME=dark|light (default dark).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const APP = process.env.APP_URL ?? 'http://localhost:8087'
const OUT = fileURLToPath(new URL('../public/images/app/', import.meta.url))
const PHONE = { width: 390, height: 844 }
/** Output suffix — the light pass writes `<name>-light.webp`. */
const SUFFIX = process.env.SUFFIX ?? ''

const session = JSON.parse(
  await readFile(fileURLToPath(new URL('.capture-session.json', import.meta.url)), 'utf8'),
)
// Tokens are bound to the fingerprint minted with them — inject the same one.
let fp = 'capture-device'
try {
  fp = (await readFile(fileURLToPath(new URL('.capture-fp', import.meta.url)), 'utf8')).trim()
} catch { /* default */ }

async function shot(page, name, quality = 82) {
  name += SUFFIX
  const png = await page.screenshot({ type: 'png' })
  const meta = await sharp(png).metadata()
  await sharp(png).webp({ quality }).toFile(`${OUT}${name}.webp`)
  console.log(`  ✓ ${name}.webp (${meta.width}×${meta.height})`)
}

async function goto(page, url, settle = 2500) {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120_000 })
  } catch {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120_000 })
  }
  try {
    await page.waitForLoadState('networkidle', { timeout: 15_000 })
  } catch { /* fine */ }
  await page.waitForTimeout(settle)
}

await mkdir(OUT, { recursive: true })
// --disable-web-security: the backend CORS allowlist only covers
// localhost:5174 — the capture browser needs to reach it from :8087.
const browser = await chromium.launch({
  args: ['--disable-web-security', '--disable-features=IsolateOrigins,site-per-process'],
})
const ctx = await browser.newContext({
  viewport: PHONE,
  deviceScaleFactor: 2,
  colorScheme: process.env.THEME === 'light' ? 'light' : 'dark',
  isMobile: true,
  hasTouch: true,
})
await ctx.addInitScript(({ s, fingerprint }) => {
  localStorage.setItem('gs.session', JSON.stringify(s))
  localStorage.setItem('gs.device_fingerprint', fingerprint)
  // Splash routes returning users straight to sign-in, not onboarding.
  localStorage.setItem(
    'Gitshop_APP_LOCAL_STORAGE',
    JSON.stringify({ indicator: 'login' }),
  )
}, { s: session, fingerprint: fp })

const page = await ctx.newPage()

const shots = [
  ['/home', 'mobile-home'],
  ['/repos', 'mobile-repos'],
  ['/orders', 'mobile-orders'],
  ['/wallet', 'mobile-wallet'],
  ['/inbox', 'mobile-inbox'],
  ['/profile', 'mobile-profile'],
]
for (const [path, name] of shots) {
  console.log(`capturing ${path}…`)
  await goto(page, `${APP}${path}`)
  await shot(page, name)
}

// Repo detail — direct route (REPO_ID) or the first repo link in the list.
console.log('capturing repo detail…')
let repoPath = process.env.REPO_ID ? `/repo/${process.env.REPO_ID}` : null
if (!repoPath) {
  await goto(page, `${APP}/repos`)
  try {
    await page.waitForSelector('[href*="/repo/"]', { timeout: 8000 })
    repoPath = await page.locator('[href*="/repo/"]').first().getAttribute('href')
  } catch { /* none */ }
}
if (repoPath) {
  await goto(page, `${APP}${repoPath}`)
  await shot(page, 'mobile-repo-detail')
} else {
  console.log('  ! no repo found — skipped')
}

// Persist whatever pair the app ended on (it rotates the refresh token on
// expiry) so mint-session's watcher keeps working after captures.
try {
  const raw = await page.evaluate(() => localStorage.getItem('gs.session'))
  if (raw) {
    const s = JSON.parse(raw)
    if (s?.accessToken && s?.refreshToken) {
      const cur = JSON.parse(
        await readFile(fileURLToPath(new URL('.capture-session.json', import.meta.url)), 'utf8'),
      )
      cur.accessToken = s.accessToken
      cur.refreshToken = s.refreshToken
      await writeFile(
        fileURLToPath(new URL('.capture-session.json', import.meta.url)),
        JSON.stringify(cur, null, 2),
      )
      console.log('session file synced from app')
    }
  }
} catch { /* non-fatal */ }

await ctx.close()
await browser.close()
console.log('done')
