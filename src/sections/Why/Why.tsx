/**
 * 01 · WHY THIS PROPERTY — location, access, scale, demographics, regional
 * reach. The data-driven "feel the scale" beat that earns the rest of the deck.
 */
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { StatRow } from '@/components/ui/StatRow'
import { TrustStrip } from '@/components/ui/TrustStrip'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { STOCK } from '@/lib/placeholder'

export default function Why() {
  const { why } = property
  return (
    <Section id="why" backdrop={<StockImage src={STOCK.why} eager />} scrim="left">
      <SectionHead id="why" eyebrow="The Opportunity" title={why.headline} lede={why.lede} />

      <StatRow stats={why.stats} className="mt-8" />

      <Reveal className="mt-7" delay={0.08}>
        <TrustStrip />
      </Reveal>

      <Reveal className="mt-7" delay={0.1}>
        <ul className="grid max-w-3xl gap-3 sm:grid-cols-2">
          {why.reach.map((r) => (
            <li key={r} className="flex items-start gap-3 text-muted">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-8">
        <CTA to="/deck/retail" variant="outline">
          Step inside
        </CTA>
      </div>
    </Section>
  )
}
