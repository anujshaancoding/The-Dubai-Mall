/**
 * PressRow — "Recognised by" authority signal. Third-party names carry weight
 * self-praise can't. Placed near a decision point. (Outlets illustrative until
 * verified — see content note.)
 */
import { property } from '@/content/property'
import { cx } from '@/lib/utils'

export function PressRow({ className }: { className?: string }) {
  return (
    <div className={cx('flex flex-wrap items-center justify-center gap-x-8 gap-y-3', className)}>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">Recognised by</span>
      {property.proof.press.map((p) => (
        <span key={p} className="font-display text-lg text-text/55 transition-colors hover:text-text/80">
          {p}
        </span>
      ))}
    </div>
  )
}
