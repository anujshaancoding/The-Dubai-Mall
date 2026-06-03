/**
 * 03 · LUXURY — Fashion Avenue. The elevated, distinct positioning that earns
 * flagship leasing and luxury sponsorships.
 */
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'

export default function Luxury() {
  const { luxury } = property
  return (
    <Section id="luxury" backdrop={<StockImage src={STOCK.luxury} eager />} scrim="bottom">
      <SectionHead id="luxury" eyebrow="Fashion Avenue" title={luxury.headline} lede={luxury.lede} />

      <Reveal className="mt-6" delay={0.05}>
        <p className="max-w-xl font-display text-[var(--t-h3)] leading-tight text-gold">
          {luxury.positioning}
        </p>
      </Reveal>

      <Reveal className="mt-8" delay={0.1}>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6">
          {luxury.brands.map((b) => (
            <span
              key={b}
              className="font-display text-[clamp(1.1rem,2.2vw,1.7rem)] text-text/75 transition-colors hover:text-text"
            >
              {b}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-8">
        <CTA to={moduleHref(luxury.cta)}>Lease a flagship</CTA>
      </div>
    </Section>
  )
}
