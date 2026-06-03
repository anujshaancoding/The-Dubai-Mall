/**
 * LEASING MODULE — segmented leasing paths (luxury · retail · F&B · pop-up) as a
 * no-scroll sub-deck, each with a tailored pitch, plus an inquiry CTA.
 */
import { ModuleShell, pathById } from '@/modules/ModuleShell'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { CTA } from '@/components/ui/CTA'
import { STOCK } from '@/lib/placeholder'

const segments = [
  { id: 'luxury', name: 'Luxury Flagship', pitch: 'A Fashion Avenue address among the world’s top luxury houses, in front of the highest per-capita luxury spenders on Earth.', specs: ['Fashion Avenue', '500–2,000 m²', 'Valet + concierge clientele'] },
  { id: 'retail', name: 'Retail', pitch: 'Prime concourse positioning in the busiest retail address in the world — 105M visitors a year walking your door.', specs: ['Multi-level concourses', 'Flexible footprints', 'Anchored by global brands'] },
  { id: 'fnb', name: 'Food & Beverage', pitch: 'Fountain-view terraces and destination food halls where dining is the main event and dwell time runs for hours.', specs: ['Waterfront terraces', 'Full kitchens', '200+ F&B neighbours'] },
  { id: 'popup', name: 'Pop-up & Activation', pitch: 'Short-lease, high-impact space for launches and seasonal brand moments with built-in footfall.', specs: ['Days to months', 'Turnkey fit-out', 'Concourse + atrium sites'] },
]

export default function LeasingModule() {
  const path = pathById('lease')

  const slides = [
    // the four paths
    <Stagger key="segments" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Four ways in.</h2>
      </StaggerItem>
      <Stagger className="grid gap-5 md:grid-cols-2" delay={0.12}>
        {segments.map((s) => (
          <StaggerItem key={s.id} className="flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-7">
            <h3 className="font-display text-[var(--t-h3)] leading-tight">{s.name}</h3>
            <p className="mt-3 text-muted">{s.pitch}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.specs.map((sp) => (
                <li key={sp} className="rounded-full border border-line px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                  {sp}
                </li>
              ))}
            </ul>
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
      eyebrow="Leasing"
      title="Find your storefront."
      intro="Four tailored paths into the world’s busiest retail address — each engineered for a different kind of brand."
      heroImage={STOCK.leasingHero}
      slides={slides}
    />
  )
}
