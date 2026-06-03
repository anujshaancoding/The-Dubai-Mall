/**
 * 02 · RETAIL — the retail environment, key tenants, and growth trajectory.
 * Drives the leasing conversation.
 */
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { StatRow } from '@/components/ui/StatRow'
import { Testimonial } from '@/components/ui/Testimonial'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'
import type { Tenant } from '@/content/types'

const tierLabel: Record<Tenant['tier'], string> = {
  flagship: 'Flagship',
  luxury: 'Luxury',
  midtier: 'Brand',
  popup: 'Pop-up',
}
const tierDot: Record<Tenant['tier'], string> = {
  flagship: 'bg-gold',
  luxury: 'bg-gold-bright',
  midtier: 'bg-energy',
  popup: 'bg-loss',
}

export default function Retail() {
  const { retail } = property
  return (
    <Section id="retail" backdrop={<StockImage src={STOCK.retail} eager />} scrim="bottom">
      <SectionHead id="retail" eyebrow="The Tenant Mix" title={retail.headline} lede={retail.lede} />

      <StatRow stats={retail.growth} className="mt-8 max-w-2xl lg:grid-cols-2" />

      <Reveal className="mt-8" delay={0.1}>
        <div className="flex flex-wrap gap-2.5">
          {retail.tenants.map((t) => (
            <span
              key={t.name}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/40 px-4 py-2 text-sm text-text"
              title={t.note}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${tierDot[t.tier]}`} />
              {t.name}
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted">
                {tierLabel[t.tier]}
              </span>
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8" delay={0.1}>
        <Testimonial id="lease" />
      </Reveal>

      <div className="mt-8">
        <CTA to={moduleHref(retail.cta)}>Request the leasing pack</CTA>
      </div>
    </Section>
  )
}
