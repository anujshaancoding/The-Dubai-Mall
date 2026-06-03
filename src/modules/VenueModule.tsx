/**
 * VENUE MODULE — a venue-specific deep dive (Performing Arts / Exposition) as a
 * no-scroll sub-deck. The template for any future named venue: one file, one
 * route, dropped into the registry (brief Phase 2 expandability).
 */
import { ModuleShell, pathById } from '@/modules/ModuleShell'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { CTA } from '@/components/ui/CTA'
import { property } from '@/content/property'
import { STOCK } from '@/lib/placeholder'

const specs = [
  { label: 'Configurations', value: 'Theatre · Gala · Convention · Expo floor' },
  { label: 'Capacity', value: 'Up to 5,000 across modes' },
  { label: 'Technical', value: 'Broadcast feeds · Rigging · LED façade tie-in' },
  { label: 'Access', value: 'Dedicated load-in · VIP arrival · Hotel-linked' },
]

export default function VenueModule() {
  const path = pathById('events')
  const venues = property.events.venues

  const slides = [
    // venue spec
    <Stagger key="spec" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Venue spec.</h2>
      </StaggerItem>
      <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2" delay={0.12}>
        {specs.map((s) => (
          <StaggerItem key={s.label} className="bg-base/80 p-7">
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold">{s.label}</div>
            <div className="mt-2 font-display text-[var(--t-h3)] leading-tight">{s.value}</div>
          </StaggerItem>
        ))}
      </Stagger>
    </Stagger>,

    // inside the property
    <Stagger key="inside" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Inside the property.</h2>
      </StaggerItem>
      <Stagger className="flex flex-col border-y border-line" delay={0.12}>
        {venues.map((v) => (
          <StaggerItem key={v.id} as="div" className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line py-4 first:border-t-0">
            <span className="font-display text-[var(--t-h3)] leading-tight">{v.name}</span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-gold">{v.capacity}</span>
            <span className="w-full text-sm text-muted md:w-auto md:flex-1 md:pl-8 md:text-right">{v.use}</span>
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
      eyebrow="Venue"
      title="Performing Arts & Exposition."
      intro="Purpose-built, flexible halls for residencies, premieres, conventions, and trade expos — wrapped in the footfall of the world’s most-visited destination."
      heroImage={STOCK.venueHero}
      slides={slides}
    />
  )
}
