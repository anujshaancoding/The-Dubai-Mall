/**
 * 03 · LUXURY — Fashion Avenue. The elevated, distinct positioning that earns
 * flagship leasing and luxury sponsorships. Carries the leasing proof figures,
 * a wall of maison marks (each opens a drop-in "investment case" deck), and a
 * Fashion-Avenue gallery (slideshow lightbox).
 */
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'
import { LuxuryGallery } from './LuxuryGallery'
import { BrandDetail } from './BrandDetail'

export default function Luxury() {
  const { luxury } = property
  const profiles = luxury.brandProfiles
  const [selected, setSelected] = useState<string | null>(null)
  const brandRefs = useRef<(HTMLButtonElement | null)[]>([])
  const openedFrom = useRef<number | null>(null)

  const closeDetail = () => {
    const from = openedFrom.current
    setSelected(null)
    if (from != null) window.setTimeout(() => brandRefs.current[from]?.focus(), 0)
  }

  return (
    <Section id="luxury" backdrop={<StockImage src={STOCK.luxury} eager />} scrim="left">
      <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[1.05fr_1fr]">
        {/* ─ left: the pitch ─ */}
        <div>
          <SectionHead id="luxury" eyebrow="Fashion Avenue" title={luxury.headline} lede={luxury.lede} />

          <Reveal className="mt-5" delay={0.05}>
            <p className="max-w-xl font-display text-[var(--t-h3)] leading-tight text-gold">
              {luxury.positioning}
            </p>
          </Reveal>

          {luxury.stats && (
            <Reveal className="mt-7" delay={0.1}>
              <div className="grid grid-cols-3 gap-x-6 border-y border-line py-5">
                {luxury.stats.map((s) => (
                  <div key={s.id}>
                    <div className="legible font-display font-medium leading-none text-[clamp(1.9rem,3.4vw,3rem)] text-text">
                      {s.display}
                    </div>
                    <div className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold">
                      {s.label}
                    </div>
                    {s.context && (
                      <p className="legible mt-1.5 hidden max-w-[22ch] text-[0.72rem] leading-snug text-text/60 sm:block">
                        {s.context}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <div className="mt-8">
            <CTA to={moduleHref(luxury.cta)}>Lease a flagship</CTA>
          </div>
        </div>

        {/* ─ right: maisons + the setting ─ */}
        <div className="lg:pl-4">
          <Reveal delay={0.12}>
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold/70" />
                <span className="eyebrow">The Maisons</span>
              </div>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted/80">
                Tap for the investment case
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 overflow-hidden rounded-md border border-line/70 sm:grid-cols-5">
              {luxury.brands.map((b, i) => {
                const hasProfile = !!profiles?.[b]
                return (
                  <button
                    key={b}
                    ref={(el) => (brandRefs.current[i] = el)}
                    type="button"
                    disabled={!hasProfile}
                    aria-haspopup={hasProfile ? 'dialog' : undefined}
                    aria-label={hasProfile ? `${b} — view investment case` : b}
                    onClick={() => {
                      if (!hasProfile) return
                      openedFrom.current = i
                      setSelected(b)
                    }}
                    className="group relative flex h-[4.6rem] items-center justify-center border-b border-r border-line/40 px-2 text-center text-[clamp(0.72rem,1vw,0.95rem)] text-text/55 transition-colors duration-300 hover:bg-text/[0.03] hover:text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-gold disabled:cursor-default enabled:cursor-pointer"
                  >
                    <BrandLogo brand={b} />
                    {hasProfile && (
                      <span className="pointer-events-none absolute right-1.5 top-1.5 text-[0.7rem] text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        ↗
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <p className="mt-2.5 text-[0.64rem] leading-snug text-muted/80">
              Marks shown are trademarks of their respective owners and indicate tenancy only.
            </p>
          </Reveal>

          <Reveal className="mt-7" delay={0.18}>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-gold/70" />
              <span className="eyebrow">Inside the Wing</span>
            </div>
            <div className="mt-4">{luxury.gallery && <LuxuryGallery images={luxury.gallery} />}</div>
          </Reveal>
        </div>
      </div>

      {/* the drop-in investment-case deck — portalled to escape the Section's
          AutoFit transform so it fills the true viewport */}
      {createPortal(
        <AnimatePresence>
          {selected && profiles?.[selected] && (
            <BrandDetail brand={selected} profile={profiles[selected]} onClose={closeDetail} />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </Section>
  )
}
