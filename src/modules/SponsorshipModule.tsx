/**
 * SPONSORSHIP MODULE — the reference deep-dive as a no-scroll sub-deck:
 * partnership tiers, the payoff math, the audience data, activations, and the
 * partnership CTA — one slide each. Reached from Attractions / Audience + fork.
 */
import { ModuleShell, pathById } from '@/modules/ModuleShell'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { Counter } from '@/components/primitives/Counter'
import { CTA } from '@/components/ui/CTA'
import { MediaValue } from '@/components/ui/MediaValue'
import { Testimonial } from '@/components/ui/Testimonial'
import { property } from '@/content/property'
import { STOCK } from '@/lib/placeholder'

const tiers = [
  { name: 'Title Partner', price: 'Bespoke', perks: ['Naming on a venue or marquee moment', 'Always-on physical + digital presence', 'First right on tentpole events'], featured: true },
  { name: 'Platform Partner', price: 'From annual', perks: ['Concourse + façade media package', 'Seasonal activation windows', 'Co-branded campaign rights'] },
  { name: 'Activation Partner', price: 'Per campaign', perks: ['Pop-up / experiential footprint', 'Footfall + dwell reporting', 'Content capture rights'] },
]

export default function SponsorshipModule() {
  const path = pathById('sponsorship')
  const { audience, events } = property

  const slides = [
    // tiers
    <Stagger key="tiers" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Partnership tiers.</h2>
      </StaggerItem>
      <Stagger className="grid gap-5 lg:grid-cols-3" delay={0.12}>
        {tiers.map((t) => (
          <StaggerItem key={t.name} className={`flex h-full flex-col rounded-2xl border p-7 ${t.featured ? 'border-gold/50 bg-gold/[0.06]' : 'border-line bg-surface/40'}`}>
            <h3 className="font-display text-[var(--t-h3)]">{t.name}</h3>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-gold">{t.price}</p>
            <ul className="mt-5 flex flex-col gap-3">
              {t.perks.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </Stagger>,

    // payoff math
    <Stagger key="payoff" className="space-y-3">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">The payoff, in their terms.</h2>
      </StaggerItem>
      <StaggerItem>
        <p className="max-w-xl text-muted">Footfall is the input. This is the return.</p>
      </StaggerItem>
      <StaggerItem>
        <MediaValue className="mt-5" />
      </StaggerItem>
    </Stagger>,

    // audience data
    <Stagger key="audience" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">The audience you’re buying.</h2>
      </StaggerItem>
      <StaggerItem className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {audience.clusters.map((c) => (
          <div key={c.id} className="bg-base/80 p-6">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: c.color }} />
            <div className="mt-3 font-display text-3xl leading-none">
              <Counter value={Math.round(c.share * 100)} display={`${Math.round(c.share * 100)}%`} />
            </div>
            <div className="mt-2 text-sm text-text">{c.name}</div>
            <div className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{c.affinity.join(' · ')}</div>
          </div>
        ))}
      </StaggerItem>
    </Stagger>,

    // activations + proof
    <Stagger key="activations" className="space-y-8">
      <StaggerItem>
        <h2 className="font-display text-[var(--t-h2)] leading-tight">Activations that have landed here.</h2>
      </StaggerItem>
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" delay={0.12}>
        {events.moments.map((m) => (
          <StaggerItem key={m.id} className="rounded-2xl border border-line bg-surface/40 p-6">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-gold">{m.kind}</span>
            <h3 className="mt-2 font-display text-xl leading-tight">{m.title}</h3>
            <p className="mt-2 font-mono text-xs text-energy">{m.metric}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <StaggerItem>
        <Testimonial id="sponsorship" />
      </StaggerItem>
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
      eyebrow="Sponsorship"
      title="Own a moment in front of 105M people."
      intro="Physical presence plus always-on media inside the world’s most-visited destination — structured into partnership tiers, backed by real audience data."
      heroImage={STOCK.sponsorshipHero}
      slides={slides}
    />
  )
}
