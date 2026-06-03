# Inside the Opportunity — Design Write-Up

*The Dubai Mall · interactive sales deck · ~2-page rationale*

## The problem I was actually solving

The brief's real pain isn't "we need a nicer pitch" — it's that the pitch is
**fragmented**: a rep juggles a YouTube tab, a static PDF, a demographics
spreadsheet, and a verbal narration. So I optimised for one thing: a **single
self-contained artifact** that works *both* screen-shared on a live call *and* sent
as a link a prospect explores alone, and that — within ten seconds — makes a
tenant, sponsor, or event partner *feel* the opportunity and then routes them to a
specific action (lease / sponsor / book).

## Why a Digideck, not a website

The brief is explicit: *"build a presentation deck, not a website."* That single
line drove the core architecture decision. An earlier scrolling-page draft was
scrapped because, however polished, a long scroll reads as a website. The shipped
build is a **deck**: it opens on a **cover**, offers a **table of contents** for
**non-linear** jumping, presents **discrete full-screen sections** cross-faded one
at a time (not a scroll), and **branches into deep-dive sub-decks** (Leasing,
Sponsorship, Events, Venue). Keyboard nav (←/→, `m`, `Esc`), progress dots, and a
persistent top bar make it feel like a controllable instrument on a live call.

## The three decisions I'd defend

1. **Content is data, not markup.** The whole deck is driven by one typed
   `PropertyContent` object. Swapping The Dubai Mall for American Dream or Mall of
   the Emirates means authoring one file — zero component changes. This is the
   answer to the *Expandability* criterion, made literal rather than asserted.
2. **Sections and modules are registries.** Adding, reordering, or removing a
   section is a one-line edit to `sections.ts`; the menu, prev/next order, and
   routing all derive from it. A new deep-dive module is one file + one registry
   entry. The Phase-2 "expandable sub-modules" requirement is structural, not a
   promise.
3. **One design system, enforced in code.** Color, type, motion, and z-index live
   once in `tokens.ts`, mirrored to CSS variables that Tailwind reads. Three
   signature eases, a dark-luxury palette (near-black, champagne gold as the "yes,"
   electric blue for data), and an editorial type pairing (Fraunces / Inter /
   JetBrains Mono) give the Apple/Hermès register without per-component drift.

**Video-first, honestly.** The cover is a self-hosted official Emaar clip played in
two phases — an ambient looped title window, then a play-once guided tour that
opens the deck when it ends — with a 4K `.webm` / 1080p `.mp4` fallback chain.
Self-hosting (vs. a YouTube embed) buys real control of autoplay, looping, the
muted→unmuted handoff, and removes a runtime third-party dependency.

## How I used AI

- **Claude / Claude Code (Anthropic)** was the primary build partner — scaffolding
  components, designing the `PropertyContent` schema, drafting motion choreography
  and sales copy, and synthesising the conversion research and headline figures.
  Everything was reviewed line-by-line; the schema and registry architecture were
  deliberate human calls that AI then accelerated.
- **A generative image pipeline is specced and ready** (`docs/AI-PROMPT-SHEET.md`):
  an art-direction "bible" plus ten tool-agnostic prompts (Midjourney / Flux /
  Ideogram / SDXL / DALL·E 3) prioritising the four brand *activations* you can't
  photograph — the highest-value, most defensible AI slots.
- **Provenance is tracked in code.** Every visual carries an `origin`
  (`official` / `ai-generated` / `stock` / `placeholder`), so the AI footprint is
  auditable with a single grep rather than claimed in prose.

**Honest state today:** shipped imagery is licensed Wikimedia Commons photography
of the real property (credited in `public/img/CREDITS.md`) as a high-quality
stopgap; the cover is the official Emaar film. The AI renders are the documented
next step, not yet wired in — I'd rather ship real, attributed photography than
mislabel stock as AI work.

## What I'd improve with more time

1. **Generate and wire the AI activation stills** — run the prompt sheet for the
   four event "moments" and flip their `origin` to `ai-generated`. This is the
   single biggest lift to the AI-Integration story and the one place AI clearly
   beats stock (un-photographable concepts).
2. **Per-section background video.** `SectionVideo` already supports poster-first,
   in-view-only background clips; I'd source short loops per section so video
   carries more of the story beyond the cover.
3. **Replace illustrative data with verified figures.** Testimonials, review
   scores, press, and media-value modelling are flagged illustrative in
   `dataDisclaimer`; I'd substitute audited Emaar numbers and real partner quotes.
4. **Measured performance pass.** The build is lazy/code-split for a 90+ Lighthouse
   target, but I'd run real Lighthouse/WebPageTest profiles, compress the video
   ladder, and add adaptive sources for slower connections.
5. **Deeper modules + analytics.** Richer leasing floor-plan/tier interactions, and
   lightweight event tracking on CTA clicks so the sales team learns which path
   each prospect takes.

*Bottom line: I optimised for signal over polish-everywhere — a real deck
architecture that a non-technical team can re-skin to any property in one file, with
an honest, auditable account of where AI did and didn't do the work.*
