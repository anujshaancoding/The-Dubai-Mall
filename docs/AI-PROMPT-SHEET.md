# AI Image Prompt Sheet — Tier 1 + Tier 2

Ready-to-paste prompts for the 10 foreground images that gain the most from
bespoke AI stills (see [AI-USAGE.md](AI-USAGE.md) for the provenance system).
Tool-agnostic — works in Midjourney, Flux, Ideogram, SDXL, DALL·E 3, etc.

**Output specs**
- Aspect ratio **16:9** (every slot is `object-cover` full-bleed).
- Cards render small → **2560×1440** is plenty; if upscaling is cheap, go 4K.
- Format: export **JPG/WebP**, keep each file **under ~400 KB** (these load on the deck).
- **No text, no logos, no watermarks, no real brand marks, no distorted faces.**

**Where each file lands** — drop renders in `/public/ai/`, then point the matching
key in [`src/lib/placeholder.ts`](../src/lib/placeholder.ts) at it and flip
`origin: 'placeholder'` → `'ai-generated'` on the asset in
[`src/content/malls/dubai-mall.ts`](../src/content/malls/dubai-mall.ts).

---

## House style (append to every prompt)

> Cinematic editorial photograph, The Dubai Mall / Downtown Dubai. Dark luxury
> palette: near-black, deep charcoal, champagne-gold accents, cool electric-blue
> highlights. Confident, high-end, Apple/Hermès restraint meets Disney/Universal
> scale. Wide architectural lens, blue-hour or golden-hour, shallow depth on
> details, volumetric light, subtle haze, fine film grain. Photorealistic, ultra
> detailed, 8k. No text, no logos, no watermarks, no brand marks, no people's
> faces in close-up. --ar 16:9

*(Midjourney: keep the `--ar 16:9`; other tools: set 16:9 in the UI and drop the flag.)*

---

## TIER 1 — Events "moments" (4) — the highest-value batch

These depict **concepts you cannot photograph** (hypothetical brand activations),
and they currently reuse generic backdrops. Biggest, most defensible AI win.

### 1 · `platformLaunch` → "Global Product Launch" (2.3M reach)
> A premium global product-launch event on the grand multi-storey atrium concourse
> of The Dubai Mall: a sculptural reveal stage under a vast glass roof, beams of
> warm gold and electric-blue light fanning over a sleek minimalist plinth, an
> elegant crowd silhouetted at the balconies above, anticipation in the air.
> **[+ house style]**

### 2 · `platformTakeover` → "Façade Brand Takeover" (180M media value)
> A monumental architectural media takeover at night: the enormous façade of an
> iconic Downtown Dubai tower and mall exterior wrapped in a seamless abstract
> light-projection — flowing gold and electric-blue geometry, no logos — reflected
> in water below, Burj-Khalifa-scale skyline, cinematic and awe-inspiring.
> **[+ house style]**

### 3 · `platformConcert` → "Headline Performance" (12K live + broadcast)
> A headline concert staged at the open-air fountain promenade beside The Dubai
> Mall at night: a glowing performance stage, lasers and warm spotlights raking a
> vast crowd of raised hands, the illuminated fountains and tower behind, broadcast
> cameras, electric energy, lens flare. **[+ house style]**

### 4 · `platformActivation` → "Immersive Activation" (47% dwell uplift)
> An immersive experiential brand installation inside the mall atrium: a sleek
> mirrored-and-LED tunnel pavilion glowing electric-blue and champagne-gold,
> reflective floor, visitors wandering through as soft silhouettes, futuristic and
> tactile, museum-grade finish, no logos. **[+ house style]**

---

## TIER 2 — Attraction cards (6) — cohesion + fixes 2 mismatches

### 5 · `aquarium` → Dubai Aquarium & Underwater Zoo
> The Dubai Aquarium underwater acrylic tunnel: a glowing turquoise-blue walkway
> beneath a colossal tank, rays and schooling fish drifting overhead, caustic light
> rippling on visitors' silhouettes, immersive and serene, deep-blue palette with a
> warm key light. **[+ house style]**

### 6 · `fountain` → The Dubai Fountain
> The Dubai Fountain mid-performance at blue hour: towering choreographed water jets
> lit gold and white against the dark lake, the illuminated tower soaring behind,
> mist catching the light, grand and romantic, reflections on the water.
> **[+ house style]**

### 7 · `rink` → Olympic-size Ice Rink
> An Olympic-size indoor ice rink inside a luxury mall: pristine pale-blue ice under
> dramatic overhead lighting, elegant motion-blurred skaters, soft champagne-gold
> ambient glow from the surrounding galleries, polished and cinematic.
> **[+ house style]**

### 8 · `vr` → VR Park & PlayDXB  *(currently mis-mapped to a waterfall photo — fix)*
> A next-generation immersive entertainment park: a neon-lit arcade hall in electric
> blue and magenta-to-gold gradients, glowing arcade architecture, players in VR
> headsets as energetic silhouettes, futuristic, high-energy, reflective floors.
> **[+ house style]**

### 9 · `cinema` → Reel Cinemas  *(currently reuses a generic interior — fix)*
> A luxury cinema auditorium: deep plush recliner seats in shadow facing a vast
> glowing screen, warm champagne-gold step lighting along the aisles, Dolby-premium
> atmosphere, moody and exclusive, deep blacks. **[+ house style]**

### 10 · `dino` → Dubai Dino
> A towering 24-metre Diplodocus dinosaur skeleton mounted in a grand sunlit mall
> atrium, glass roof and multi-level balconies around it, dramatic uplighting on the
> bones, sense of scale and wonder, warm-neutral palette with gold accents.
> **[+ house style]**

---

## After generating

1. Save as `/public/ai/<key>.jpg` (e.g. `platformTakeover.jpg`, `aquarium.jpg`).
2. In `src/lib/placeholder.ts`, point the key at `ai('<key>.jpg')` (I'll add an
   `ai()` helper alongside `asset()`).
3. In `src/content/malls/dubai-mall.ts`, set `origin: 'ai-generated'` (and an
   optional `credit:` naming the model) on each matching `MediaAsset`.
4. Re-run `npm run build`. The audit (`grep -roh "origin: '[a-z-]*'" src`) will then
   show real `ai-generated` counts instead of all `placeholder`.
