import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://localhost:5173'
const browser = await chromium.launch()
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.addInitScript((t) => {
    try { localStorage.setItem('gitshop-theme', t) } catch {}
  }, theme)
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(3000)
  const sections = await page.$$('main section')
  console.log(`${theme}: ${sections.length} sections`)
  for (let i = 0; i < sections.length; i++) {
    const el = sections[i]
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(1600)
    await el.screenshot({ path: `tmp/sec-${theme}-${String(i).padStart(2, '0')}.png` })
  }
  await page.close()
}
await browser.close()
