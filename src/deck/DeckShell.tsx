/**
 * DeckShell — the persistent frame around every section. This is what makes the
 * experience a DECK and not a scrolling website:
 *
 *  - a slim top bar (mark · section counter+label · menu toggle),
 *  - the Menu (table of contents) for non-linear jumps,
 *  - NavControls (prev/next + progress) and keyboard arrows for sequential moves,
 *  - one full-screen section at a time, cross-faded on change via AnimatePresence.
 *
 * Sections are nested routes rendered through <Outlet>; the shell keys the
 * transition on the pathname, resets scroll, syncs the active section to the
 * store, and moves focus to the new section heading for accessibility.
 */
import { Suspense, useEffect, useRef } from 'react'
import { Link, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu } from '@/deck/Menu'
import { NavControls } from '@/deck/NavControls'
import { SocialBar } from '@/components/ui/SocialBar'
import { useDeckNav } from '@/deck/useDeckNav'
import { useDeck } from '@/state/store'
import { property } from '@/content/property'
import { z, motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cx } from '@/lib/utils'

function SectionFallback() {
  return <div className="h-full w-full bg-ink" aria-hidden />
}

export function DeckShell() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduced = useReducedMotion()
  const { index, total, current, go } = useDeckNav()
  const menuOpen = useDeck((s) => s.menuOpen)
  const toggleMenu = useDeck((s) => s.toggleMenu)
  const setMenu = useDeck((s) => s.setMenu)
  const setActiveSection = useDeck((s) => s.setActiveSection)
  const mainRef = useRef<HTMLDivElement>(null)

  // The menu is a navigation surface, never a persistent state: force it closed
  // on entering the deck and on every section change (guards against a stale
  // open menu carrying over — e.g. arrow-key nav while it's open).
  useEffect(() => {
    setMenu(false)
  }, [location.pathname, setMenu])

  // Sync active section to the store + move focus on change. There is no scroll
  // to reset — every section is exactly one screen (see AutoFit).
  useEffect(() => {
    setActiveSection(current.id)
    const t = window.setTimeout(() => {
      // preventScroll: focusing the heading must never nudge the no-scroll panel.
      document.getElementById(`${current.id}-title`)?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(t)
  }, [current.id, setActiveSection])

  // Keyboard navigation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      } else if (e.key.toLowerCase() === 'm') {
        toggleMenu()
      } else if (e.key === 'Escape') {
        setMenu(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, toggleMenu, setMenu])

  // Same-level moves slide horizontally in the travel direction (next → from the
  // right, prev → from the left). Direction is the section-index delta.
  const prevIndex = useRef(index)
  const direction = index >= prevIndex.current ? 1 : -1
  useEffect(() => {
    prevIndex.current = index
  }, [index])

  const variants = reduced
    ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
      }

  return (
    <div className="relative h-screen-d w-full overflow-hidden bg-ink">
      {/* chrome legibility gradients */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/85 to-transparent"
        style={{ zIndex: z.topbar - 1 }}
      />
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 to-transparent"
        style={{ zIndex: z.nav - 1 }}
      />

      {/* top bar — kept above the full-window menu so its toggle stays usable */}
      <header
        className="stage fixed inset-x-0 top-0 flex h-[var(--header-h)] items-center justify-between"
        style={{ zIndex: z.menu + 10 }}
      >
        <Link
          to="/"
          className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-text/90 transition-colors hover:text-gold"
        >
          {property.shortName}
        </Link>

        <div
          className={cx(
            'hidden items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted transition-opacity duration-300 sm:flex',
            menuOpen ? 'pointer-events-none opacity-0' : 'opacity-100',
          )}
        >
          <span className="text-gold">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-line">/</span>
          <span>{String(total).padStart(2, '0')}</span>
          <span className="ml-2 text-text/80">{current.label}</span>
        </div>

        <button
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-text transition-colors hover:text-gold"
        >
          <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Menu'}</span>
          {/* two bars that cross into an × when open */}
          <span className="relative flex h-4 w-5 items-center justify-center">
            <motion.span
              className="absolute h-px w-5 bg-current"
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
              transition={{ duration: tokens.duration.base, ease: tokens.ease.power }}
            />
            <motion.span
              className="absolute h-px w-5 bg-current"
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
              transition={{ duration: tokens.duration.base, ease: tokens.ease.power }}
            />
          </span>
        </button>
      </header>

      <Menu />

      {/* the active section — a fixed, non-scrolling full-screen stage */}
      <main ref={mainRef} className="absolute inset-0 overflow-hidden">
        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={location.pathname}
            className="absolute inset-0"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: tokens.duration.base, ease: tokens.ease.power }}
          >
            <Suspense fallback={<SectionFallback />}>{outlet}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* social links on every section except the closing CTA fork */}
      {current.id !== 'paths' && <SocialBar />}
      <NavControls />
    </div>
  )
}
