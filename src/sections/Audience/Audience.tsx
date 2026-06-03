/**
 * 07 · THE AUDIENCE — visitor segments reframed as commercial opportunities.
 * Centrepiece: a live D3 orbital constellation (drag / hover / click) whose
 * selection drives an insight panel that turns each audience into a deal.
 */
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { CTA } from '@/components/ui/CTA'
import { AudienceConstellation } from '@/sections/Audience/AudienceConstellation'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { STOCK } from '@/lib/placeholder'

export default function Audience() {
  const { audience } = property
  const reduced = useReducedMotion()
  const [activeId, setActiveId] = useState(audience.clusters[0].id)
  const active = audience.clusters.find((c) => c.id === activeId)!

  return (
    <Section id="audience" backdrop={<StockImage src={STOCK.audience} eager />} scrim="full">
      <SectionHead id="audience" eyebrow="Who You Reach" title={audience.headline} lede={audience.lede} />

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* the constellation */}
        <div className="relative">
          <AudienceConstellation
            clusters={audience.clusters}
            totalLabel="105M"
            activeId={activeId}
            onSelect={setActiveId}
            reduced={reduced}
          />
          <p className="mt-1 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
            {reduced ? 'Tap a world to explore' : 'Drag a world · tap to explore'}
          </p>
        </div>

        {/* insight panel */}
        <div className="rounded-2xl border border-line bg-ink/85 p-7 backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-3">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: active.color, boxShadow: `0 0 12px ${active.color}` }} />
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                  {Math.round(active.share * 100)}% of footfall
                </span>
              </div>
              <h3 className="mt-3 font-display text-[var(--t-h3)] leading-tight">{active.name}</h3>
              <p className="mt-2 text-muted">{active.blurb}</p>

              <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line">
                {active.insights.map((ins, i) => (
                  <motion.div
                    key={ins.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    className="flex items-center justify-between bg-base/80 px-4 py-3 transition-colors hover:bg-surface"
                  >
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-muted">{ins.label}</dt>
                    <dd className="text-sm text-text">{ins.value}</dd>
                  </motion.div>
                ))}
              </dl>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {active.affinity.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-gold/40 px-2.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold hover:text-ink"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8">
        <CTA to={moduleHref('sponsorship')}>Reach them</CTA>
      </div>
    </Section>
  )
}
