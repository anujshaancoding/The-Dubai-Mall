# AI Usage Manifest

How generative and assistive AI is used in this project, and how every asset's
provenance is tracked. (Evaluation criterion: **AI Integration, 15%**.)

## Asset provenance — tracked in code

Every visual is a typed `MediaAsset` with an explicit `origin`:

| `origin` | Meaning |
| --- | --- |
| `official` | Real asset from the property (e.g. the Emaar cover film) |
| `ai-generated` | Produced with a generative model (see prompt library) |
| `stock` | Licensed stock |
| `placeholder` | Temporary themed placeholder, pending swap |

Search the codebase for `origin:` to audit every asset. Today shipped imagery is
licensed `stock` photography of the real property (Wikimedia Commons, mapped in
`src/lib/placeholder.ts` — attribution in `public/img/CREDITS.md`); the cover film
is `official`. **No `ai-generated` assets are wired in yet** — the prompt library
below ([AI-PROMPT-SHEET.md](AI-PROMPT-SHEET.md)) is the ready-to-run next step.

## Where AI is (and will be) used

1. **Imagery & renders** — where official assets are unavailable, AI fills the
   gap: section backdrops (aerial, Fashion Avenue, dining, aquarium, concert),
   attraction cards, activation mockups, and portal art. Each generated file
   flips its `origin` to `ai-generated` when it lands in `/public`.
2. **Design acceleration** — component scaffolding, the content schema, motion
   choreography, and copy drafting were produced with **Claude / Claude Code
   (Anthropic)**, then reviewed and refined by hand.
3. **Research & data** — headline figures were gathered and cross-checked from
   public sources (Emaar / Wikipedia) with **Claude Code**; all are marked
   indicative pending verification (`dataDisclaimer`).

## Swapping placeholders for AI assets

1. Generate the asset (Midjourney / Runway / Sora / DALL·E, etc.).
2. Drop it in `/public/ai/…`.
3. Update the `src` in `src/content/malls/dubai-mall.ts` and set
   `origin: 'ai-generated'` (add a `credit` if relevant).

No component changes are required — the content layer is the single swap point.

## Recommended prompt direction (Art Direction Bible, abridged)

- **Palette:** near-black, champagne gold, cool electric blue accents.
- **Mood:** cinematic, luxury, confident, high-energy; Apple/Hermès restraint
  meets Disney/Universal scale.
- **Lensing:** wide architectural, golden-hour or blue-hour, shallow depth on
  detail shots, no text, no logos, no watermarks.
- **Negative:** cluttered, low-light noise, distorted faces, brand marks.
