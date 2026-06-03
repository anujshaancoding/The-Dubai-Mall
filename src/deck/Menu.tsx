/**
 * Menu — the deck's table of contents (the brief's non-linear navigation). Drops
 * down to fill the whole window from the top; sections are a centred VERTICAL
 * list, one per line (never wrapped), auto-scaled to fit. The header hamburger
 * morphs into the close (×). Closes on select, on the ×, on Escape, on 'm'.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AutoFit } from '@/components/layout/AutoFit'
import { sections } from '@/deck/sections'
import { useDeckNav } from '@/deck/useDeckNav'
import { useDeck } from '@/state/store'
import { property } from '@/content/property'
import { z, motion as tokens } from '@/design/tokens'
import { cx } from '@/lib/utils'

export function Menu() {
  const open = useDeck((s) => s.menuOpen)
  const setMenu = useDeck((s) => s.setMenu)
  const { index } = useDeckNav()

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          aria-label="Sections"
          className="fixed inset-0 flex flex-col overflow-hidden bg-ink/97 backdrop-blur-2xl"
          style={{ zIndex: z.menu }}
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: tokens.duration.slow, ease: tokens.ease.power }}
        >
          <div
            className="flex h-full w-full flex-col"
            style={{ paddingTop: 'var(--deck-pad-top)', paddingBottom: '4.5rem' }}
          >
            <AutoFit>
              <div className="flex flex-col items-center text-center">
                <motion.span
                  className="eyebrow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                >
                  {property.shortName} · Contents
                </motion.span>

                <ul className="mt-8 flex flex-col items-center gap-1.5">
                  {sections.map((s, i) => {
                    const active = i === index
                    return (
                      <motion.li
                        key={s.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.28 + i * 0.04, duration: tokens.duration.base, ease: tokens.ease.luxe }}
                      >
                        <Link
                          to={`/deck/${s.path}`}
                          onClick={() => setMenu(false)}
                          aria-current={active ? 'true' : undefined}
                          className={cx(
                            'group flex items-baseline gap-4 whitespace-nowrap transition-colors',
                            active ? 'text-text' : 'text-muted hover:text-text',
                          )}
                        >
                          <span className="w-8 shrink-0 text-right font-mono text-[0.72rem] tracking-[0.18em] text-gold">
                            {s.index}
                          </span>
                          <span className="font-display font-medium leading-[1.05] text-[clamp(1.6rem,4.2vh,3rem)]">
                            {s.label}
                          </span>
                          <span
                            className={cx(
                              'ml-1 self-center transition-all duration-500',
                              active
                                ? 'w-8 opacity-100'
                                : 'w-0 opacity-0 group-hover:w-6 group-hover:opacity-70',
                              'h-px bg-gold',
                            )}
                          />
                        </Link>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>
            </AutoFit>
          </div>

          <Link
            to="/"
            onClick={() => setMenu(false)}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-gold"
          >
            ← Back to cover
          </Link>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
