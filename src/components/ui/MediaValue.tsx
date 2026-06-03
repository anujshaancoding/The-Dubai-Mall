/**
 * MediaValue — the sponsor payoff math: impressions → media value → ROI.
 * Sponsors buy outcomes, not footfall; this translates scale into their return.
 */
import { Reveal } from '@/components/primitives/Reveal'
import { property } from '@/content/property'
import { cx } from '@/lib/utils'

export function MediaValue({ className }: { className?: string }) {
  const m = property.mediaValue
  const cells = [
    { v: m.dailyImpressionsDisplay, l: 'daily impressions', s: 'prime concourse placement' },
    { v: m.monthlyMediaValue, l: 'media value / month', s: 'illustrative model' },
    { v: m.roi, l: 'target ROI', s: 'sponsors expect 2–4×' },
    { v: m.integratedUplift, l: 'ROI uplift', s: 'in-venue + digital, integrated' },
  ]
  return (
    <div className={className}>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((c, i) => (
          <Reveal key={c.l} delay={i * 0.06}>
            <div className="h-full bg-base/80 p-7">
              <div className={cx('font-display font-medium leading-none', i === 1 ? 'text-gold' : 'text-text', 'text-[clamp(2rem,3.6vw,3rem)]')}>
                {c.v}
              </div>
              <div className="mt-2.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-gold">{c.l}</div>
              <div className="mt-1.5 text-sm text-muted">{c.s}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-3 max-w-2xl text-xs text-muted">{m.note}</p>
    </div>
  )
}
