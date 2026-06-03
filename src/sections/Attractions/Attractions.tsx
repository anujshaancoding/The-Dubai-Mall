/**
 * 05 · ATTRACTIONS & ENTERTAINMENT — the major differentiator. World-class
 * attractions turn footfall into dwell time into spend. Drives sponsorship and
 * experiential activations.
 */
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'

export default function Attractions() {
  const { attractions } = property
  return (
    <Section id="attractions" backdrop={<StockImage src={STOCK.attractions} eager />} scrim="full">
      <SectionHead id="attractions" eyebrow="The Differentiator" title={attractions.headline} lede={attractions.lede} />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {attractions.items.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.05}>
            <article className="group relative h-56 overflow-hidden rounded-2xl border border-line">
              <StockImage src={a.media.src} alt={a.media.alt} className="transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                {a.metric && (
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold">{a.metric}</span>
                )}
                <h3 className="mt-2 font-display text-[var(--t-h3)] leading-tight">{a.name}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-muted opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {a.blurb}
                </p>
                <div className="mt-3 flex gap-1.5">
                  {a.bestFor.map((b) => (
                    <span key={b} className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <CTA to={moduleHref(attractions.cta)}>Activate here</CTA>
      </div>
    </Section>
  )
}
