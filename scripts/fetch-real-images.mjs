/**
 * Fills public/images/<slot>.webp with real photography:
 *  - product / hero / storefront slots  → the seller's real S3 media
 *    (public repo "Shoes": gitshop-repository-media bucket).
 *  - editorial slots                    → deterministic picsum photos
 *    (real photography instead of the vector placeholders).
 *
 *   node scripts/fetch-real-images.mjs
 *
 * Re-run safe — files are overwritten each run.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const OUT = fileURLToPath(new URL('../public/images/', import.meta.url))
const REPO = '7687ebb1-178b-4245-9de1-040c601433d2'
const S3 = `https://gitshop-repository-media.s3.amazonaws.com/repositories/${REPO}`

/** Real product media uploaded through the app (public "Shoes" repo). */
const REAL = {
  dunk1: `${S3}/items/923acde2-550b-4759-9f35-342137f6e3da/fc352c8e-6f84-4e6d-a252-540f094bc87f-shopping (2).webp`,
  dunk2: `${S3}/items/923acde2-550b-4759-9f35-342137f6e3da/386070ac-202f-4685-94af-ea6b7642b7fd-shopping (2).webp`,
  dunk3: `${S3}/items/923acde2-550b-4759-9f35-342137f6e3da/6bb22d95-9173-4873-8771-8e85a30ac6ff-shopping (1).webp`,
  dunk4: `${S3}/items/923acde2-550b-4759-9f35-342137f6e3da/508c0b05-719f-4690-926f-cd96c7e04239-shopping.webp`,
  af1a: `${S3}/items/4d27e66d-eaf7-4f09-a939-25605af7fb74/99d47592-6f88-4d4d-9112-8b8580d79611-shopping (1).webp`,
  af1b: `${S3}/items/4d27e66d-eaf7-4f09-a939-25605af7fb74/b63ab7bb-7130-4c61-9c59-d32a4be4b92f-shopping (1).webp`,
  af1c: `${S3}/items/4d27e66d-eaf7-4f09-a939-25605af7fb74/063a40f1-e803-45d4-ba4e-e567723cd3cc-shopping.webp`,
  jordan: `${S3}/items/9a4e9891-fea3-43a2-8c2b-7eac009ed5d2/669ab172-a73c-4dfd-a631-c8cbdbc8607b-shopping.webp`,
  banner: `${S3}/banner/a0efb486-5a64-401f-bca1-e7eef4ea4c64-s-l1600.webp`,
}

/** slot id → [source, aspect WxH]. source 'picsum:<seed>' for editorial. */
const MAP = {
  // hero product stack — the seller's actual catalogue
  'hero-photo-1': [REAL.dunk1, [800, 1000]],
  'hero-photo-2': [REAL.af1a, [800, 1000]],
  'hero-photo-3': [REAL.jordan, [800, 1000]],
  'hero-seller': [REAL.banner, [800, 1000]],
  // storefront mockup tiles
  'storefront-1': [REAL.dunk2, [800, 800]],
  'storefront-2': [REAL.af1b, [800, 800]],
  // twelve catalogue product slots
  'product-01': [REAL.dunk1, [800, 800]],
  'product-02': [REAL.af1a, [800, 800]],
  'product-03': [REAL.jordan, [800, 800]],
  'product-04': [REAL.dunk3, [800, 800]],
  'product-05': [REAL.af1c, [800, 800]],
  'product-06': [REAL.dunk4, [800, 800]],
  'product-07': [REAL.af1b, [800, 800]],
  'product-08': [REAL.dunk2, [800, 800]],
  'product-09': [REAL.banner, [800, 800]],
  'product-10': [REAL.af1a, [800, 800]],
  'product-11': [REAL.jordan, [800, 800]],
  'product-12': [REAL.dunk1, [800, 800]],
  // category tiles — fashion gets the real shoes, others picsum
  'category-fashion': [REAL.dunk4, [800, 800]],
  'category-beauty': ['picsum:gs-beauty', [800, 800]],
  'category-electronics': ['picsum:gs-electronics', [800, 800]],
  'category-home': ['picsum:gs-home', [800, 800]],
  'category-food': ['picsum:gs-food', [800, 800]],
  'category-accessories': ['picsum:gs-accessories', [800, 800]],
  // editorial / lifestyle slots
  'seller-section': ['picsum:gs-seller', [800, 1000]],
  'wholesaler-section': ['picsum:gs-warehouse', [800, 1000]],
  'usecase-social': ['picsum:gs-social', [800, 1000]],
  'usecase-shop': ['picsum:gs-shop', [800, 1000]],
  'usecase-creator': ['picsum:gs-creator', [800, 1000]],
  'usecase-dropship': ['picsum:gs-dropship', [800, 1000]],
  'usecase-brand': ['picsum:gs-brand', [800, 1000]],
  'about-wide': ['picsum:gs-team', [1600, 900]],
  'step-1': ['picsum:gs-step1', [800, 600]],
  'step-2': ['picsum:gs-step2', [800, 600]],
  'step-3': ['picsum:gs-step3', [800, 600]],
  'step-4': ['picsum:gs-step4', [800, 600]],
  'blog-01': ['picsum:gs-blog1', [1600, 900]],
  'blog-02': ['picsum:gs-blog2', [1600, 900]],
  'blog-03': ['picsum:gs-blog3', [1600, 900]],
  'blog-04': ['picsum:gs-blog4', [1600, 900]],
  'blog-05': ['picsum:gs-blog5', [1600, 900]],
  'blog-06': ['picsum:gs-blog6', [1600, 900]],
}

async function fetchBuffer(url) {
  const r = await fetch(encodeURI(url), { signal: AbortSignal.timeout(20_000) })
  if (!r.ok) throw new Error(`${r.status} ${url}`)
  return Buffer.from(await r.arrayBuffer())
}

async function main() {
  await mkdir(OUT, { recursive: true })
  let done = 0
  for (const [slot, [src, [w, h]]] of Object.entries(MAP)) {
    const url = src.startsWith('picsum:')
      ? `https://picsum.photos/seed/${src.slice(7)}/${w}/${h}`
      : src
    try {
      const buf = await fetchBuffer(url)
      const webp = await sharp(buf)
        .resize(w, h, { fit: 'cover', position: 'centre' })
        .webp({ quality: 82 })
        .toBuffer()
      await writeFile(`${OUT}${slot}.webp`, webp)
      done += 1
      console.log(`  ✓ ${slot}.webp`)
    } catch (e) {
      console.log(`  ! ${slot}: ${e.message}`)
    }
  }
  console.log(`done — ${done}/${Object.keys(MAP).length} images → public/images/`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
