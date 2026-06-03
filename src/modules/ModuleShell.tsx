/**
 * ModuleShell — the common frame for every deep-dive module. A module is a
 * SUB-DECK, not a page: it never scrolls. Content is authored as an array of
 * `slides`; the shell shows one full-screen slide at a time (masthead first),
 * auto-fit to the viewport, with the same prev/next + dots + keyboard model as
 * the main deck and a sticky "back to deck" control.
 */
import { useEffect, useState, useRef, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AutoFit } from '@/components/layout/AutoFit'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { SocialBar } from '@/components/ui/SocialBar'
import { property } from '@/content/property'
import { z, motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useDeck } from '@/state/store'
import { playPageTurn } from '@/lib/sfx'
import { cx, clamp } from '@/lib/utils'

interface ModuleShellProps {
  eyebrow: string
  title: string
  intro: string
  heroImage?: string
  /** Content slides. The masthead (title + intro over the hero) is slide 0. */
  slides: ReactNode[]
}

export function ModuleShell({ eyebrow, title, intro, heroImage, slides }: ModuleShellProps) {
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const total = slides.length + 1
  const [index, setIndex] = useState(0)
  const dir = useRef(1)

  const go = (d: -1 | 1) => {
    const next = clamp(index + d, 0, total - 1)
    if (next !== index) {
      playPageTurn()
      dir.current = d
      setIndex(next)
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const variants = reduced
    ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
      }

  return (
    <div className="relative h-screen-d w-full overflow-hidden bg-ink grain">
      {/* persistent cinematic backdrop — one image per module, behind every slide,
          so the sub-deck sits on cohesive ground and slides cross over it rather
          than over flat black. */}
      {heroImage && <ModuleBackdrop src={heroImage} reduced={reduced} />}

      {/* chrome legibility */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/85 to-transparent" style={{ zIndex: z.topbar - 1 }} />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent" style={{ zIndex: z.nav - 1 }} />

      {/* top bar */}
      <header className="stage fixed inset-x-0 top-0 flex h-[var(--header-h)] items-center justify-between" style={{ zIndex: z.topbar }}>
        <button
          onClick={() => navigate(-1)}
          className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-text"
        >
          ← Back to deck
        </button>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-gold">{eyebrow}</span>
        <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted sm:inline">
          {property.shortName}
        </span>
      </header>

      {/* the active slide */}
      <main className="absolute inset-0 overflow-hidden">
        <AnimatePresence custom={dir.current} initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            custom={dir.current}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: tokens.duration.base, ease: tokens.ease.power }}
          >
            {index === 0 ? (
              <Masthead eyebrow={eyebrow} title={title} intro={intro} />
            ) : (
              <ContentSlide>{slides[index - 1]}</ContentSlide>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <SocialBar />

      {/* bottom nav */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 flex items-center justify-between px-[var(--gutter)] py-5" style={{ zIndex: z.nav }}>
        <div className="pointer-events-auto flex items-center gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (i !== index) playPageTurn()
                dir.current = i > index ? 1 : -1
                setIndex(i)
              }}
              aria-label={`Go to slide ${i + 1}`}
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
        <div className="pointer-events-auto flex items-center gap-2">
          <NavButton label="Previous" disabled={index <= 0} onClick={() => go(-1)}>←</NavButton>
          <NavButton label="Next" disabled={index >= total - 1} onClick={() => go(1)}>→</NavButton>
        </div>
      </div>
    </div>
  )
}

/** The cohesive backdrop that lives behind every slide of a module. A slow,
 *  reduced-motion-aware Ken Burns drift gives the dark ground a little life. */
function ModuleBackdrop({ src, reduced }: { src: string; reduced: boolean }) {
  const setModuleImgReady = useDeck((s) => s.setModuleImgReady)
  const imgRef = useRef<HTMLImageElement>(null)

  // Tell the portal overlay the moment this backdrop is actually painted (the
  // image is the same cached file, so this is usually immediate) — only then
  // does the overlay cut away, so there is never a dip/fade after handoff.
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth > 0) setModuleImgReady(true)
  }, [src, setModuleImgReady])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        // starts at scale 1 so it lands exactly on the portal overlay's final
        // frame, then drifts gently (Ken Burns) for ambient life.
        initial={reduced ? false : { scale: 1 }}
        animate={reduced ? {} : { scale: [1, 1.06, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* plain <img>, fully opaque from the first frame (NOT the fading
            StockImage): the portal overlay cuts onto an identical, already-
            present image, so the backdrop never dips in after handoff. */}
        <img
          ref={imgRef}
          src={src}
          alt=""
          draggable={false}
          onLoad={() => setModuleImgReady(true)}
          className="h-full w-full select-none object-cover"
        />
      </motion.div>
      {/* same proven scrim stack as the main sections: a universal darken, a
          center-weighted gradient for legibility, and dark top/bottom anchors so
          the chrome and centered content never sit on a bright spot. */}
      <div className="absolute inset-0 bg-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/40 to-ink/90" />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}

function Masthead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative isolate h-full w-full overflow-hidden">
      <div className="stage relative z-10 flex h-full w-full flex-col" style={{ paddingTop: 'var(--deck-pad-top)', paddingBottom: 'var(--deck-pad-bottom)' }}>
        <AutoFit>
          <Stagger>
            <StaggerItem><span className="eyebrow">{eyebrow}</span></StaggerItem>
            <StaggerItem><h1 className="legible mt-5 max-w-4xl font-display font-medium text-[var(--t-display)] leading-[0.95]">{title}</h1></StaggerItem>
            <StaggerItem><p className="legible mt-6 max-w-xl text-[var(--t-lead)] font-light text-text/85">{intro}</p></StaggerItem>
            <StaggerItem><p className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">Use → to move through the deep-dive</p></StaggerItem>
          </Stagger>
        </AutoFit>
      </div>
    </section>
  )
}

function ContentSlide({ children }: { children: ReactNode }) {
  return (
    <section className="relative isolate h-full w-full overflow-hidden">
      <div className="stage relative z-10 flex h-full w-full flex-col" style={{ paddingTop: 'var(--deck-pad-top)', paddingBottom: 'var(--deck-pad-bottom)' }}>
        <AutoFit>{children}</AutoFit>
      </div>
    </section>
  )
}

function NavButton({ children, label, disabled, onClick }: { children: ReactNode; label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cx(
        'flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg transition-all duration-300',
        disabled ? 'cursor-not-allowed opacity-25' : 'text-text hover:border-gold hover:bg-gold hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

/** Helper: pull a commercial path (for its mailto CTA) by id. */
export const pathById = (id: 'lease' | 'sponsorship' | 'events') =>
  property.paths.find((p) => p.id === id)!
