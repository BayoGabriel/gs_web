# Image-generation prompts — one per placeholder

Feed each prompt below to the image generator, then save the result as
`public/images/<filename>.webp` (overwrite the existing file — no code changes
needed). Max ~1920 px on the long edge.

## Global style rules (prepend to every prompt, or bake into the model settings)

> Photorealistic photography only — no illustration, no 3D render, no CGI look.
> Natural soft daylight, real textures, real people with natural skin and
> hands. No text, logos, watermarks, or readable words anywhere in frame. No
> heavy filters or HDR. Clean, premium, editorial-catalogue feel. Brand
> context: a Nigerian/African wholesale-commerce startup — people, shops and
> settings should read as contemporary urban Nigeria (Lagos market energy) —
> diverse skin tones, local tailoring and everyday wear, small-shop and
> warehouse environments.

## Treatment note (important)

- Slots marked **COLOUR** stay in colour in the UI — generate a colour image.
- Slots marked **B&W** are auto-grayscaled by CSS (`grayscale + contrast`) —
  still generate **colour** originals, but favour strong tonal contrast and
  simple backgrounds so the grayscale conversion looks intentional.

---

## Hero stack — 3 product shots (4/5, COLOUR)

These three layer over each other like the logo — they must look like one
photoshoot: **identical light-grey seamless background (#F4F4F4), identical
soft daylight from upper-left, same camera height and lens feel**.

### `hero-photo-1.webp` (front layer, LCP image)
> Product photograph, portrait 4:5. A structured cognac-brown leather tote bag,
> three-quarter front angle, standing upright on a light-grey seamless studio
> background. Soft diffused daylight from upper-left, gentle contact shadow
> beneath. The bag fills about 70% of the frame with breathing room on all
> sides. Visible pebbled leather grain, clean stitching, minimal hardware.
> Premium catalogue e-commerce style, tack-sharp focus, COLOUR.

### `hero-photo-2.webp` (middle layer)
> Product photograph, portrait 4:5, same set and lighting as the tote-bag shot
> (light-grey seamless, soft daylight upper-left). A pair of clean white and
> off-white sneakers with gum soles, one shoe placed slightly in front of the
> other at a casual angle. Soft contact shadow, crisp detail on fabric texture
> and sole tread. Premium e-commerce catalogue style, COLOUR.

### `hero-photo-3.webp` (back layer)
> Product photograph, portrait 4:5, same set and lighting (light-grey seamless,
> soft daylight upper-left). A minimalist amber-glass skincare bottle with a
> cream pump top and a small plain cream box beside it, upright composition.
> Soft shadow, subtle glass reflections, generous negative space. Premium
> skincare e-commerce style, COLOUR.

---

## People / editorial (B&W treatment — generate in colour)

### `hero-seller.webp` (4/5)
> Editorial photograph, portrait 4:5. A young Nigerian woman — thrift reseller —
> standing in a small stockroom, holding a smartphone in one hand mid-task,
> checking a sale. A small stack of kraft-paper wrapped parcels on a wooden
> counter beside her. Waist-up environmental portrait, natural window light,
> slightly blurred shelves of folded clothes behind her. Focused half-smile,
> mid-work candid feel — not posed. Documentary magazine style.

### `step-1.webp` (4/3) — publishing a catalogue
> Editorial photograph, landscape 4:3. Over-the-shoulder shot of a Nigerian man
> at a wooden desk entering products into a laptop — the screen shows a blurred
> product-grid interface (not readable). Product samples (a shoe, a folded
> shirt, a jar) and an open notebook sit on the desk. Warm home-office light,
> shallow depth of field, hands in focus mid-typing. Documentary style.

### `step-2.webp` (4/3) — forking/browsing
> Editorial photograph, landscape 4:3. Tight close-up of dark-skinned hands
> holding a smartphone, thumb mid-scroll over a blurred grid of product
> thumbnails on the screen (unreadable, abstract). Phone angled slightly toward
> camera, shallow depth of field, soft ambient light, fabric of a shirt sleeve
> at the edge of frame. Intimate, documentary style.

### `step-3.webp` (4/3) — sharing the store link
> Editorial photograph, landscape 4:3. Two young Nigerian women in a small
> shop, one holding a phone outward toward the other, both looking at the
> screen — the moment of sharing a link. Natural laugh, candid body language,
> softly blurred shelves of packaged goods behind them. Warm daylight,
> documentary style.

### `step-4.webp` (4/3) — fulfilment
> Editorial photograph, landscape 4:3. Tight crop on hands exchanging a
> kraft-cardboard parcel at a residential doorstep — one set of hands in a
> courier's sleeve passing the box to a customer's hands. Soft natural light,
> shallow depth of field, door edge and doormat barely visible. Signals
> delivery completing itself. Documentary style.

### `seller-section.webp` (4/5)
> Editorial photograph, portrait 4:5. A confident Nigerian man in his 30s, a
> small-shop seller, standing in a bedroom-studio workspace surrounded by
> stacked parcels and a garment rail, phone in hand at chest height. Subject
> occupies lower two-thirds of frame; negative space above. Independent,
> self-made energy. Natural window light, documentary magazine style.

### `wholesaler-section.webp` (4/5)
> Editorial photograph, portrait 4:5. A Nigerian warehouse worker with a tablet
> checking inventory in a clean stockroom — tall shelving units stacked with
> uniform cardboard boxes receding into soft-focus depth. Industrial but tidy:
> concrete floor, metal shelving, daylight from high windows. Subject in
> mid-ground, depth emphasized. Documentary style.

---

## Use-case portraits (4/5, B&W treatment)

### `usecase-social.webp`
> Editorial photograph, portrait 4:5. A young Nigerian woman social seller
> filming a product video at home — smartphone on a small tripod, a folded
> Ankara-print garment arranged on a table in front of it, ring light glowing
> softly at frame edge. Mid-gesture, talking to camera. Energetic creator
> setup, natural room light, documentary style.

### `usecase-shop.webp`
> Editorial photograph, portrait 4:5. A Nigerian shop owner standing behind a
> wooden counter in a small provisions/beauty store — card reader and a few
> products on the counter, shelves of goods behind. Eye level, mid-conversation
> gesture, relaxed confidence. Daylight through the shopfront, documentary
> style.

### `usecase-creator.webp`
> Editorial photograph, portrait 4:5. A Nigerian creator at a desk recording —
> condenser microphone, camera on a mini tripod, laptop showing a blurred
> editing timeline. Studio-lite home setup with a plant and shelving.
> Mid-sentence, absorbed in work. Documentary style.

### `usecase-dropship.webp`
> Editorial photograph, portrait 4:5. A young man at a desk with a laptop
> showing multiple blurred windows — a spreadsheet beside a storefront page —
> plus a second phone propped beside the keyboard. Several browser tabs
> implied. Concentrated expression, cool daylight, signals running many
> catalogues at once. Documentary style.

### `usecase-brand.webp`
> Editorial photograph, portrait 4:5. A Nigerian fashion-brand founder standing
> beside a rack of finished garments in a small workshop — hand resting on a
> clothing rail, stacks of folded product and kraft boxes around.
> Owner-next-to-product framing, proud but unposed. Warm workshop light,
> documentary style.

---

## Category tiles (1/1, B&W treatment) — Sellers page grid

> Shared suffix for all six: "Square 1:1 composition, close crop, texture-
> forward still life, soft directional daylight, light neutral surface,
> documentary product-editorial style, no text."

### `category-fashion.webp`
> Folded garments and a section of clothing rack — layered knits, denim, and a
> patterned Ankara fabric — close crop emphasizing weave and texture. [suffix]

### `category-beauty.webp`
> Flat-lay of skincare and cosmetics: amber bottles, cream jars, a small tube
> and a natural sponge arranged on a light stone surface, top-down. [suffix]

### `category-electronics.webp`
> Flat-lay of small electronics: wireless earbuds case, braided charging cable,
> a phone and a power bank arranged on a light-grey surface, top-down. [suffix]

### `category-home.webp`
> Homeware still life: a handmade ceramic mug, folded natural linen, and a
> small terracotta plant pot with a green plant, arranged on pale wood. [suffix]

### `category-food.webp`
> Packaged food and drink: glass jars of spices and ground pepper, a kraft
> packet of chin-chin or dried snacks, and a small bottle of zobo drink,
> appetising arrangement on light wood. [suffix]

### `category-accessories.webp`
> Accessories flat-lay: a minimalist wristwatch, sunglasses, a slim leather
> wallet and a woven bracelet arranged on a light-grey surface, top-down. [suffix]

---

## Product shots for mockups (1/1, COLOUR, product treatment)

These render inside the repo/storefront mockups as the fake catalogue — they
must look like one wholesaler's real catalogue: **same flat light-grey
background (#F4F4F4), same soft front light, product centred with ~15%
padding, square, COLOUR, crisp e-commerce style**.

> Shared suffix: "Square 1:1 product photograph, flat light-grey (#F4F4F4)
> seamless background, soft even front lighting, faint contact shadow, product
> centred with generous padding, sharp focus, premium catalogue style, colour,
> no text or labels."

### `storefront-1.webp` — a structured bag (match hero-photo-1). [suffix]
### `storefront-2.webp` — a pair of sneakers (match hero-photo-2). [suffix]

### `product-01.webp` – `product-12.webp`
Twelve distinct catalogue items, same set/light, one item per image:

1. `product-01` — white/off-white sneakers with gum sole, angled pair.
2. `product-02` — cognac leather tote bag, three-quarter angle.
3. `product-03` — amber-glass skincare bottle with cream pump.
4. `product-04` — matte ceramic mug in muted sage green.
5. `product-05` — black over-ear headphones, side profile.
6. `product-06` — minimalist silver wristwatch with tan strap.
7. `product-07` — folded plain t-shirt in off-white, neatly stacked.
8. `product-08` — small scented candle in an amber jar, lid beside it.
9. `product-09` — canvas backpack in sand/khaki, standing upright.
10. `product-10` — tortoiseshell acetate sunglasses.
11. `product-11` — kraft-covered notebook with elastic band, angled.
12. `product-12` — matte black insulated water bottle.

Each prompt: "[item description]. [suffix]"

---

## Portraits (1/1, B&W treatment)

### `portrait-01.webp` (seller testimonial)
> Square head-and-shoulders portrait of a young Nigerian woman, a small-
> business seller, natural window light, softly blurred shelves of products
> behind her. Relaxed genuine expression, slight smile, looking just off
> camera. Documentary portrait style.

### `portrait-02.webp` (wholesaler testimonial)
> Square head-and-shoulders portrait of a Nigerian man in his 40s, a wholesale
> operator, softly blurred warehouse shelving behind him. Calm confident
> expression, natural light, documentary portrait style.

### `portrait-03.webp` / `portrait-04.webp` (team)
> Two matching square head-and-shoulders team portraits (one woman, one man,
> Nigerian), identical framing and lighting: plain warm-grey studio
> background, soft key light from one side, relaxed professional expressions.
> Generate as a consistent pair.

---

## Wide + article covers (16/9, B&W treatment unless noted)

### `about-wide.webp`
> Wide 16:9 documentary photograph of a small startup workspace in Lagos —
> two or three people at desks with laptops, kraft product boxes stacked
> along a wall, a garment rail in the corner, plants on the windowsill.
> Candid working atmosphere, natural daylight, not a posed handshake stock
> photo.

### `blog-01.webp` — launching a store
> 16:9 editorial photo: hands holding a phone next to an empty wooden shelf
> being stocked with first products — a "day one" feel. Soft daylight.

### `blog-02.webp` — pricing
> 16:9 editorial photo: extreme close-up of handwritten price tags tied to
> products beside a small calculator on a market counter. Shallow depth.

### `blog-03.webp` — preparing a catalogue
> 16:9 editorial photo: a printed spreadsheet beside a row of product samples
> being lined up on a table to be photographed, top-down angle.

### `blog-04.webp` — managing several catalogues
> 16:9 editorial photo: laptop on a desk showing several blurred overlapping
> windows, a notebook with scribbled lists beside it, second phone in frame.

### `blog-05.webp` — after a customer pays
> 16:9 editorial photo: a taped-up parcel next to a phone lying face-up
> showing a blurred notification screen, on a packing table. Quiet,
> satisfying moment.

### `blog-06.webp` — the wholesaler's guide
> 16:9 editorial photo: a clean warehouse aisle — tall shelving stacked with
> uniform boxes receding to a vanishing point, one person small in the
> distance with a clipboard.

---

## Negative prompt (apply globally if the tool supports it)

> illustration, cartoon, 3D render, CGI, plastic skin, extra fingers,
> deformed hands, readable text, letters, logos, watermarks, brand marks,
> heavy HDR, oversaturated, fisheye, cluttered frame, stock-photo handshake,
> cheesy grins at camera
