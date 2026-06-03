/**
 * 04 · DINING & LIFESTYLE — food as a primary reason to visit and to stay, not
 * an afterthought. Drives F&B leasing.
 */
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'

export default function Dining() {
  const { dining } = property
  return (
    <Section id="dining" backdrop={<StockImage src={STOCK.dining} eager />} scrim="bottom">
      <SectionHead id="dining" eyebrow="The Table" title={dining.headline} lede={dining.lede} />

      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {dining.venues.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.06}>
            <div className="flex h-full flex-col bg-base/80 p-5">
              {v.tag && (
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                  {v.tag}
                </span>
              )}
              <h3 className="mt-3 font-display text-[var(--t-h3)] leading-tight">{v.name}</h3>
              <p className="mt-3 text-sm text-muted">{v.blurb}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        {dining.stat && (
          <div className="flex items-baseline gap-3">
            <span className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-gold">
              <Counter value={dining.stat.value} display={dining.stat.display} />
            </span>
            <span className="max-w-[20ch] font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
              {dining.stat.label}
            </span>
          </div>
        )}
        <CTA to={moduleHref(dining.cta)}>F&amp;B leasing</CTA>
      </div>
    </Section>
  )
}
