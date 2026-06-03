/**
 * EVENTS MODULE — hosting capabilities, past highlights, and a booking CTA, as a
 * no-scroll sub-deck. Links onward to the venue module.
 */
import { Link } from 'react-router-dom'
import { ModuleShell, pathById } from '@/modules/ModuleShell'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { CTA } from '@/components/ui/CTA'
import { Testimonial } from '@/components/ui/Testimonial'
import { property } from '@/content/property'
import { STOCK } from '@/lib/placeholder'

// Risk-reversal — what de-risks a booking (conversion research: a turnkey team
// lowers perceived risk at the ask). Distinct from the section's moment reel.
const support = [
  { label: 'Dedicated team', detail: 'A partnerships lead from first call to load-out.' },
  { label: 'Turnkey production', detail: 'Rigging, power, AV and fit-out handled in-house.' },
  { label: 'Broadcast & media', detail: 'Live feeds, façade tie-in, and built-in reach.' },
]

export default function EventsModule() {
  const path = pathById('events')
  const { events } = property

  const slides = [
    // spaces & capabilities + onward link to the venue spec
    <Stagger key="spaces" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Spaces & capabilities.</h2>
      </StaggerItem>
      <Stagger className="grid gap-5 md:grid-cols-2" delay={0.12}>
        {events.venues.map((v) => (
          <StaggerItem key={v.id} className="flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-7">
            <h3 className="font-display text-[var(--t-h3)] leading-tight">{v.name}</h3>
            <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-gold">{v.capacity}</p>
            <p className="mt-3 text-muted">{v.use}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <StaggerItem>
        <Link
          to="/m/venue"
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted hover:text-gold"
        >
          Explore the venue spec → Performing Arts & Exposition
        </Link>
      </StaggerItem>
    </Stagger>,

    // proof + risk-reversal (the reason it works here, and why it's effortless)
    <Stagger key="proof" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Proven ground, made effortless.</h2>
      </StaggerItem>
      <StaggerItem>
        <Testimonial id="events" />
      </StaggerItem>
      <Stagger className="grid gap-5 sm:grid-cols-3" delay={0.12}>
        {support.map((s) => (
          <StaggerItem key={s.label} className="rounded-2xl border border-line bg-surface/40 p-6">
            <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-gold">{s.label}</h3>
            <p className="mt-3 text-sm text-muted">{s.detail}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Stagger>,

    // CTA
    <Stagger key="cta" className="flex flex-col items-start gap-5 rounded-2xl border border-gold/30 bg-gold/[0.06] p-10">
      <StaggerItem>
        <h3 className="max-w-xl font-display text-[var(--t-h2)] leading-tight">{path.promise}</h3>
      </StaggerItem>
      <StaggerItem>
        <CTA href={path.cta.href}>{path.cta.label}</CTA>
      </StaggerItem>
    </Stagger>,
  ]

  return (
    <ModuleShell
      eyebrow="Events"
      title="Stage it where the world is watching."
      intro="Broadcast-ready venues, built-in audiences, and a property that is already a global media moment. From product launches to headline concerts."
      heroImage={STOCK.eventsHero}
      slides={slides}
    />
  )
}
