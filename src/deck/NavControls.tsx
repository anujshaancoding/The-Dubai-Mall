/**
 * NavControls — sequential movement through the deck + a progress indicator.
 * Pinned bottom-right. Pairs with the Menu (jump) and keyboard arrows. The dots
 * double as a quick jump and a "where am I" readout.
 */
import { useDeckNav } from '@/deck/useDeckNav'
import { z } from '@/design/tokens'
import { cx } from '@/lib/utils'

export function NavControls() {
  const { index, total, go, goTo, atStart, atEnd, sections } = useDeckNav()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 flex items-center justify-between px-[var(--gutter)] py-5"
      style={{ zIndex: z.nav }}
    >
      {/* progress dots */}
      <div className="pointer-events-auto flex items-center gap-2">
        {sections.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(s.path)}
            aria-label={`Go to ${s.label}`}
            aria-current={i === index ? 'true' : undefined}
            className={cx(
              'h-1.5 rounded-full transition-all duration-500 ease-[var(--e-luxe)]',
              i === index ? 'w-7 bg-gold' : 'w-1.5 bg-line hover:bg-muted',
            )}
          />
        ))}
        <span className="ml-3 font-mono text-[0.65rem] tracking-[0.2em] text-muted">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      {/* prev / next */}
      <div className="pointer-events-auto flex items-center gap-2">
        <NavButton label="Previous section" disabled={atStart} onClick={() => go(-1)}>
          ←
        </NavButton>
        <NavButton label="Next section" disabled={atEnd} onClick={() => go(1)}>
          →
        </NavButton>
      </div>
    </div>
  )
}

function NavButton({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode
  label: string
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cx(
        'flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg transition-all duration-300',
        disabled
          ? 'cursor-not-allowed opacity-25'
          : 'text-text hover:border-gold hover:bg-gold hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}
