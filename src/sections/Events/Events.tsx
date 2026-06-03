/**
 * 06 · EVENTS & PLATFORM — the property as a global stage: concerts, launches,
 * façade takeovers, broadcast moments, plus dedicated venue hosting capability
 * (incl. exposition / performing-arts potential). Drives event bookings.
 */
import { Link } from 'react-router-dom'
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { moduleHref } from '@/deck/modules'

export default function Events() {
  const { events } = property
  return (
    <Section id="events" scrim="full" grain backdrop={null}>
      <SectionHead id="events" eyebrow="The Stage" title={events.headline} lede={events.lede} />

      {/* moments — a full-width grid; each card opens the events platform deep-dive */}
      <Reveal className="mt-8" delay={0.05}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {events.moments.map((m) => (
            <Link
              key={m.id}
              to={moduleHref(events.cta)}
              aria-label={`${m.title} — explore the events platform`}
              className="group relative block h-64 overflow-hidden rounded-2xl border border-line transition-colors duration-300 hover:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <StockImage src={m.media.src} alt={m.media.alt} className="transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold">{m.kind}</span>
                <h3 className="mt-1.5 font-display text-2xl leading-tight">{m.title}</h3>
                <p className="mt-1 font-mono text-xs text-energy">{m.metric}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-text/0 transition-colors duration-300 group-hover:text-text/90">
                  Explore <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* venue hosting capability */}
      <Reveal className="mt-8" delay={0.1}>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {events.venues.map((v) => (
            <div key={v.id} className="bg-base/80 p-5">
              <h3 className="font-display text-xl leading-tight">{v.name}</h3>
              <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-gold">{v.capacity}</p>
              <p className="mt-2 text-sm text-muted">{v.use}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-8">
        <CTA to={moduleHref(events.cta)}>Book the venue</CTA>
      </div>
    </Section>
  )
}
