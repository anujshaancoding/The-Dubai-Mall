/**
 * StatRow — the "feel the scale" figures. Each stat counts up on view, with a
 * unit, a label, and a one-line commercial context. Used by the Why section and
 * reused in modules.
 */
import { Reveal } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import type { Stat } from '@/content/types'
import { cx } from '@/lib/utils'

interface StatRowProps {
  stats: Stat[]
  className?: string
}

export function StatRow({ stats, className }: StatRowProps) {
  return (
    <div className={cx('grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {stats.map((s, i) => (
        <Reveal key={s.id} delay={i * 0.06}>
          <div className="border-l-2 border-gold/50 pl-5">
            <div className="legible flex items-baseline gap-1.5 font-display font-medium text-[clamp(2.6rem,5.2vw,4.5rem)] leading-none text-text">
              <Counter value={s.value} display={s.display} />
              {s.unit && <span className="text-[0.36em] font-light text-muted">{s.unit}</span>}
            </div>
            <div className="mt-2.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-gold">
              {s.label}
            </div>
            {s.context && <p className="legible mt-2 max-w-[28ch] text-sm text-text/70">{s.context}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
