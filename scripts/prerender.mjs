/**
 * Static prerender: renders every route with the SSR bundle in dist-ssg/ and
 * writes a full index.html per route into dist/. Crawlers that never execute
 * JS get real content; browsers hydrate the same markup via hydrateRoot.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const { render, paths, ssrMeta } = await import(
  pathToFileURL(join(root, 'dist-ssg', 'entry-ssg.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Rebuild the route's <head> meta from what useDocumentMeta recorded during render. */
function applyMeta(html, meta) {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${esc(meta.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${esc(meta.url)}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${esc(meta.url)}" />`,
    )
  const extra =
    `<meta property="og:title" content="${esc(meta.title)}" />\n    ` +
    `<meta property="og:description" content="${esc(meta.description)}" />\n    ` +
    `<meta name="twitter:title" content="${esc(meta.title)}" />\n    ` +
    `<meta name="twitter:description" content="${esc(meta.description)}" />`
  return out.replace('</head>', `    ${extra}\n  </head>`)
}

const lastmod = new Date().toISOString().slice(0, 10)

/** Crawler metadata per route — exact matches first, then prefixes, then a default. */
const SITEMAP_META = [
  ['/', { priority: '1.0', changefreq: 'weekly' }],
  ['/product', { priority: '0.9', changefreq: 'monthly' }],
  ['/sellers', { priority: '0.8', changefreq: 'monthly' }],
  ['/wholesalers', { priority: '0.8', changefreq: 'monthly' }],
  ['/pricing', { priority: '0.8', changefreq: 'monthly' }],
  ['/blog', { priority: '0.6', changefreq: 'weekly' }],
  ['/guides', { priority: '0.6', changefreq: 'monthly' }],
  ['/docs', { priority: '0.6', changefreq: 'monthly' }],
  ['/help', { priority: '0.6', changefreq: 'monthly' }],
  ['/resellers', { priority: '0.3', changefreq: 'yearly' }],
  ['/about', { priority: '0.5', changefreq: 'yearly' }],
  ['/contact', { priority: '0.5', changefreq: 'yearly' }],
  ['/signup', { priority: '0.7', changefreq: 'yearly' }],
  ['/privacy', { priority: '0.2', changefreq: 'yearly' }],
  ['/terms', { priority: '0.2', changefreq: 'yearly' }],
  ['/accessibility', { priority: '0.2', changefreq: 'yearly' }],
]
const SITEMAP_EXCLUDE = new Set(['/signin', '/ui-kit'])

function sitemapMeta(path) {
  const exact = SITEMAP_META.find(([p]) => p === path)
  if (exact) return exact[1]
  if (path.startsWith('/product/')) return { priority: '0.8', changefreq: 'monthly' }
  if (path.startsWith('/guides/')) return { priority: '0.6', changefreq: 'monthly' }
  return { priority: '0.7', changefreq: 'monthly' }
}

for (const path of paths) {
  if (path === '/resellers') {
    // Static redirect — crawlers and no-JS browsers land on /sellers.
    const html = `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta http-equiv="refresh" content="0; url=/sellers" /><link rel="canonical" href="https://gitshop.co/sellers" /><title>Redirecting — GitShop</title></head><body><p>Redirecting to <a href="/sellers">/sellers</a>.</p></body></html>`
    await mkdir(join(dist, 'resellers'), { recursive: true })
    await writeFile(join(dist, 'resellers', 'index.html'), html)
    console.log('prerendered /resellers (redirect)')
    continue
  }

  const { html: appHtml, status } = await render(path)
  let out = template.replace(
    /<div id="root">[\s\S]*<\/div>(\s*)<\/body>/,
    `<div id="root" data-prerendered="1">${appHtml}</div>$1</body>`,
  )
  if (ssrMeta.title) out = applyMeta(out, ssrMeta)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, out)
  console.log(`prerendered ${path} (${status}, ${(appHtml.length / 1024).toFixed(1)} KB)`)
}

// Sitemap is generated, not hand-maintained — every prerendered route is a
// real page, so crawlers (and AI assistants) discover the whole site.
const urls = paths
  .filter((p) => !SITEMAP_EXCLUDE.has(p))
  .map((p) => {
    const { priority, changefreq } = sitemapMeta(p)
    return `  <url><loc>https://gitshop.co${p}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
  })
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
console.log(`sitemap.xml — ${urls.length} URL(s)`)
