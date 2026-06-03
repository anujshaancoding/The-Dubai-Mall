# Inside the Opportunity — The Dubai Mall

> An interactive, **video-first sales deck** for the world's most-visited
> destination. Built as a **Digideck** — a cover → menu → navigable deck of
> full-screen sections → deep-dive modules → CTAs — not a scrolling website.

It makes a prospective **tenant, sponsor, or event partner** *feel* the
commercial opportunity within ten seconds, then routes them to a specific
action: **lease, sponsor, or book**. It works two ways: screen-shared on a live
sales call, or sent as a standalone link a prospect explores alone.

---

## ✦ The format (why this is a deck, not a website)

The brief is explicit: *"build a presentation deck, not a website. See Digideck."*
A Digideck opens on a **cover**, gives the viewer a **table of contents** to jump
around **non-linearly**, presents **discrete full-screen sections**, embeds
**video + interactive modules**, and branches into **deep-dive sub-decks**. This
project is built on exactly that model:

```
COVER  (self-hosted Emaar film — looped title window → play-once guided tour)
   │
DECK SHELL  ─ top bar · ☰ Menu/TOC (jump anywhere) · ◀ prev / next ▶ · progress dots · ←/→ keys
   │   one full-screen section at a time, cross-faded (not one long scroll)
   ├─ 01 Why This Property   06 Events & Platform
   ├─ 02 Retail              07 The Audience (interactive)
   ├─ 03 Luxury              08 Visitor Voices
   ├─ 04 Dining & Lifestyle  09 The Address
   └─ 05 Attractions         10 Choose Your Path  ──┐ portals
                                                    ▼
DEEP-DIVE MODULES  /m/leasing · /m/sponsorship · /m/events · /m/venue
```

Sections map **1:1 to the brief's story beats**, and every section ends in a
single, specific CTA (lease / sponsor / book).

---

## ✦ Tech stack

- **React 18 + TypeScript + Vite** — fast, typed, code-split end to end
- **React Router** — the deck shell (route-per-section) + deep-dive module routes
- **Framer Motion** — `AnimatePresence` section transitions + entrance choreography
- **Tailwind** — layout utilities only; all brand tokens live in CSS variables
- **Zustand** — minimal global state (entered, active section, menu, sound)
- **Self-hosted HTML5 video** — the full-bleed cover film, served from `/public/video`
  as 4K VP9 `.webm` with a 1080p `.mp4` fallback (no third-party embed; see
  [LocalVideo.tsx](src/components/media/LocalVideo.tsx))
- **d3-force** — the physics layout behind the interactive **Audience constellation**

Deliberately lean — d3-force is the only data-viz dependency and motion the only
heavy vendor — so the initial payload is small and the 90+ Lighthouse target is
comfortable. Heavy vendors (motion, router) are split into their own chunks;
**every section and module lazy-loads into its own chunk** (see the build output).

## ✦ Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to /dist (+ 404.html SPA fallback)
npm run preview    # serve the build locally
```

**Deploy (static):**
- **GitHub Pages (configured)** — pushing to `main` runs
  [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds with
  the Vite base set to `/<repo-name>/` automatically (`VITE_BASE`) and publishes
  `dist` to Pages. React Router's `basename` mirrors that base and the
  `dist/404.html` copy makes deep links resolve. One-time: repo **Settings → Pages
  → Source: GitHub Actions** (the workflow also attempts to enable this for you).
- **Vercel / Netlify** — point at this folder, build `npm run build`, output `dist`
  (base stays `/`). Add an SPA rewrite (all routes → `/index.html`); the build also
  emits `dist/404.html` as a fallback for hosts that use it.

---

## ✦ Architecture (why it scales without a rewrite)

```
src/
├─ content/          ← THE SWAP POINT. One typed dataset drives the whole deck.
│  ├─ types.ts          PropertyContent schema (the contract)
│  ├─ malls/            dubai-mall.ts  (a second mall = one new file here)
│  └─ property.ts       active selector — change subject in one line
├─ deck/             ← the deck engine
│  ├─ sections.ts       SectionMeta[] — add/reorder/remove a section in one line
│  ├─ modules.ts        ModuleMeta[] — deep-dive registry + commercial→route map
│  ├─ DeckShell.tsx     top bar · transitions · keyboard nav · focus mgmt
│  ├─ Menu.tsx          table of contents (non-linear jump)
│  ├─ NavControls.tsx   prev/next + progress
│  └─ useDeckNav.ts     URL ⇄ section index, go()/goTo()
├─ sections/         ← one folder per section (lazy-loaded)
├─ modules/          ← Leasing · Sponsorship · Events · Venue mini-decks (lazy)
├─ components/       ← layout (Section, SectionHead, AutoFit) · media (LocalVideo,
│                       SectionVideo, StockImage) · ui (CTA, StatRow, …) · primitives (Counter, SplitText, Reveal)
├─ design/tokens.ts  ← single source of truth (color/type/motion/z), mirrored to CSS vars
├─ state/store.ts    ← tiny Zustand store
├─ hooks/            ← reduced-motion · media-query · in-viewport
├─ lib/              ← placeholder (STOCK media map) · sfx · utils
└─ styles/           ← global.css · theme.css (CSS-variable design tokens)
```

Three decisions make it expandable:

1. **Content is data, not markup.** Swapping The Dubai Mall for another property
   means authoring one object that satisfies `PropertyContent` — no component
   changes. (See [src/content/types.ts](src/content/types.ts).)
2. **Sections are a registry.** A new section is one entry in
   [src/deck/sections.ts](src/deck/sections.ts); the Menu, prev/next order, and
   routing all derive from it.
3. **Modules are a registry too.** A new deep-dive is one file + one entry in
   [src/deck/modules.ts](src/deck/modules.ts) — the brief's Phase-2 expandability.

## ✦ The cover film

The intro is a two-phase film built on an **official Emaar clip** — *"The District |
Dubai Mall"* (from the official *Dubai Mall by Emaar* channel), **self-hosted** in
`/public/video` rather than embedded from a third party:

1. **Title** — a short ambient window (`hero.titleStart`–`titleEnd`) loops behind a
   knockout-masked wordmark, with a single **START** control.
2. **Guided tour** — the full film plays once; a **SKIP TOUR** control and a progress
   line are the only chrome, and the deck opens automatically when it ends.

It serves **4K VP9 `.webm` first** (Chrome/Firefox/Edge) with a **1080p `.mp4`
fallback** (Safari), selected by the browser via `<source>` type hints
([LocalVideo.tsx](src/components/media/LocalVideo.tsx)). Self-hosting gives true
control over resolution, autoplay, looping, and the muted→unmuted handoff — no
player chrome and no runtime dependency on an embed. The source clip and its
`[start, end]` windows live in content (`hero.*`) and swap in one line.

> Reduced-motion / autoplay-blocked viewers get the poster + controls with no
> broken layout. (`hero.youtubeId` is retained in content purely as a provenance
> reference to the original Emaar upload.)

## ✦ Performance & accessibility

- **Lazy + code-split** per section and per module; lean dependency tree.
- **Reduced motion** honoured in CSS *and* JS (`useReducedMotion`) — transitions
  resolve to static states; the cover shows the poster instead of the film.
- **Keyboard:** ←/→ (and ↑/↓, PageUp/Down) move between sections; `m` toggles the
  menu; `Esc` closes it. Focus moves to each section heading on change.
- Semantic landmarks, `aria-current` on the active section, `aria-label`ed split
  headings, focus-visible rings, full-viewport `dvh` sizing for mobile chrome.

## ✦ Design decisions

- **Dark luxury palette** — near-black canvas, champagne **gold** (the "yes"),
  electric **blue** for data/energy, a single hot red reserved for opportunity-cost.
- **Editorial type pairing** — Fraunces (display) · Inter (UI) · JetBrains Mono
  (technical labels) for the Apple/Hermès register.
- **One motion language** — three signature eases (luxe / power / glide) defined
  once in [tokens.ts](src/design/tokens.ts) and reused everywhere.

## ✦ AI tools used

This project was **built with AI in the loop, not just decorated by it.**

- **Claude / Claude Code (Anthropic)** — the primary build assistant: scaffolding
  React components, designing the typed `PropertyContent` schema, drafting the
  motion choreography and sales copy, and synthesising the conversion research and
  headline data. Authored and reviewed line-by-line, not vibe-shipped.
- **Generative image pipeline (specced, tool-agnostic)** — a full art-direction
  brief plus ten ready-to-paste prompts live in
  [docs/AI-PROMPT-SHEET.md](docs/AI-PROMPT-SHEET.md) for Midjourney / Flux /
  Ideogram / SDXL / DALL·E 3, targeting the highest-value slots first: the four
  hypothetical brand *activations* you cannot photograph.
- **Provenance tracked in code** — every visual is a typed `MediaAsset` with an
  `origin` (`official` · `ai-generated` · `stock` · `placeholder`); grep `origin:`
  to audit it. Full manifest in [docs/AI-USAGE.md](docs/AI-USAGE.md).

**Honest current state:** shipped imagery is **licensed Wikimedia Commons
photography** of the real property ([public/img/CREDITS.md](public/img/CREDITS.md)),
used as a high-quality stopgap; the cover film is the official Emaar clip. AI
renders are the documented next step (the pipeline above), not yet wired in.

The page-turn sound on slide changes is "Page Turn" by Mark DiAngelo
([SoundBible](https://soundbible.com/2066-Page-Turn.html), **CC BY 3.0**) — see
[public/audio/CREDITS.md](public/audio/CREDITS.md); all other UI sounds are
synthesized at runtime (no files).

## ✦ Data disclaimer

Headline figures for The Dubai Mall are **indicative**, compiled from public
reporting (Emaar / Wikipedia) for this prototype, and must be verified against
official Emaar sources before any external use. See `dataDisclaimer` in
[src/content/malls/dubai-mall.ts](src/content/malls/dubai-mall.ts).
