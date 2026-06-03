/**
 * 09 · THE ADDRESS — the "where" beat on a real, interactive map. A keyless
 * Google Maps embed (themed dark to match the deck) is centred on the property
 * with an animated gold marker pulsing over it; the facts panel frames the
 * catchment around it. Data-driven via `geo` so it swaps with the property.
 */
import { motion } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Dark-mode Google Maps via CSS filter (the embed can't be styled without a key).
const MAP_FILTER = 'invert(0.92) hue-rotate(180deg) saturate(0.7) contrast(0.9) brightness(0.92)'

export default function Location() {
  const { geo, name, location } = property
  const reduced = useReducedMotion()

  const query = encodeURIComponent(`${name}, ${location.city}`)
  const mapSrc = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <Section id="location" scrim="full" grain>
      <SectionHead id="location" eyebrow="Find It" title={geo.headline} lede={geo.lede} />

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ── the real map ────────────────────────────────────────── */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[600px] overflow-hidden rounded-2xl border border-line">
          <iframe
            title={`Map of ${name}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
            style={{ filter: MAP_FILTER, border: 0 }}
          />
          {/* theme vignette so the map blends into the deck (doesn't block panning) */}
          <div className="pointer-events-none absolute inset-0 vignette rounded-2xl" />
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/10" />

          {/* animated highlight marker over the property (centre of the embed) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="relative flex h-5 w-5 items-center justify-center">
              {!reduced && (
                <>
                  <motion.span
                    className="absolute inset-0 rounded-full bg-gold/40"
                    animate={{ scale: [1, 3], opacity: [0.55, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.span
                    className="absolute inset-0 rounded-full bg-gold/30"
                    animate={{ scale: [1, 3], opacity: [0.4, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1.1 }}
                  />
                </>
              )}
              <motion.span
                className="h-3 w-3 rounded-full bg-gold shadow-[0_0_16px_rgb(var(--c-gold))]"
                initial={{ scale: 0, y: -8 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              />
            </span>
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="legible mt-2 block whitespace-nowrap rounded-full bg-ink/70 px-3 py-1 text-center font-display text-sm font-medium text-text backdrop-blur-sm"
            >
              {geo.centerLabel}
            </motion.span>
          </div>
        </div>

        {/* ── facts ───────────────────────────────────────────────── */}
        <div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {geo.facts.map((f, i) => (
              <Reveal key={f.label} delay={0.1 + i * 0.06}>
                <div className="h-full bg-ink/70 p-5 backdrop-blur-sm">
                  <div className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-none text-gold">
                    {f.value}
                  </div>
                  <div className="mt-2 text-[0.78rem] leading-snug text-muted">{f.label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6" delay={0.3}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {geo.rings.map((r) => (
                <span key={r.id} className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                  <span className="h-px w-4 bg-gold/50" />
                  {r.label}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-7">
            <CTA to="/deck/paths">Choose your path</CTA>
          </div>
        </div>
      </div>
    </Section>
  )
}
