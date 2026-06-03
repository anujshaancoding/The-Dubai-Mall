/**
 * LuxuryGallery — a Fashion-Avenue image strip with a near-full-screen lightbox
 * that plays as a slideshow:
 *   · images cross-fade in/out,
 *   · auto-advance every 4.5s (a progress line shows the countdown),
 *   · a soft synthesized ambient pad at very light volume (mutable),
 *   · hover to pause, ←/→ to step, Esc to close.
 *
 * The key handler runs in the CAPTURE phase so it preempts the DeckShell's
 * window-level arrow nav. Focus returns to the opening thumbnail on close;
 * reduced motion drops the auto-advance + cross-fade (manual, instant).
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import type { MediaAsset } from '@/content/types'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motion as tokens } from '@/design/tokens'
import { startAmbient, stopAmbient, unlockAudio } from '@/lib/sfx'

const ADVANCE_MS = 4500

// Slow "Ken Burns" moves — varied per slide so consecutive images feel alive.
// Run longer than ADVANCE_MS so the motion never finishes/snaps before the swap.
const KEN_BURNS = [
  { from: { scale: 1.0, x: '0%', y: '0%' }, to: { scale: 1.12, x: '0%', y: '0%' } }, // zoom in
  { from: { scale: 1.12, x: '0%', y: '0%' }, to: { scale: 1.0, x: '0%', y: '0%' } }, // zoom out
  { from: { scale: 1.08, x: '-3%', y: '0%' }, to: { scale: 1.08, x: '3%', y: '0%' } }, // pan L→R
  { from: { scale: 1.1, x: '3%', y: '1.5%' }, to: { scale: 1.04, x: '-3%', y: '-1.5%' } }, // drift + zoom out
  { from: { scale: 1.04, x: '0%', y: '3%' }, to: { scale: 1.12, x: '0%', y: '-3%' } }, // zoom in + rise
]

export function LuxuryGallery({ images }: { images: MediaAsset[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(false)
  const reduced = useReducedMotion()
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const dialogRef = useRef<HTMLDivElement>(null)
  const openedFrom = useRef<number | null>(null)

  const isOpen = open != null

  const close = useCallback(() => {
    const from = openedFrom.current
    setOpen(null)
    if (from != null) window.setTimeout(() => thumbRefs.current[from]?.focus(), 0)
  }, [])

  const step = useCallback(
    (dir: -1 | 1) => setOpen((i) => (i == null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  )

  // Keyboard (capture phase) — preempts the deck's section arrows while open.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        e.stopPropagation()
        if (e.key === 'Escape') close()
        else step(e.key === 'ArrowRight' ? 1 : -1)
      }
    }
    window.addEventListener('keydown', onKey, true)
    dialogRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey, true)
  }, [isOpen, close, step])

  // Cosy ambient pad while open (unless muted). Opening is a user gesture, so
  // the audio context may resume; very light volume, fades out on close.
  useEffect(() => {
    if (isOpen && !muted) {
      startAmbient()
      return () => stopAmbient()
    }
  }, [isOpen, muted])

  // Auto-advance — re-armed on every slide; paused on hover / reduced motion.
  useEffect(() => {
    if (!isOpen || paused || reduced) return
    const t = window.setTimeout(() => step(1), ADVANCE_MS)
    return () => window.clearTimeout(t)
  }, [isOpen, open, paused, reduced, step])

  const active = open == null ? null : images[open]
  const kb = KEN_BURNS[(open ?? 0) % KEN_BURNS.length]

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {images.map((img, i) => (
          <Reveal key={img.id} delay={0.04 * i} y={16}>
            <button
              ref={(el) => (thumbRefs.current[i] = el)}
              type="button"
              onClick={() => {
                openedFrom.current = i
                unlockAudio()
                setPaused(false)
                setOpen(i)
              }}
              aria-label={`View: ${img.alt}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md border border-line transition-colors duration-300 hover:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <StockImage src={img.src} alt={img.alt} className="transition-transform duration-700 ease-[var(--e-luxe)] group-hover:scale-105" />
              <span className="absolute inset-0 bg-ink/10 transition-colors duration-300 group-hover:bg-transparent" />
              <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-text/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
        {active && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            tabIndex={-1}
            className="fixed inset-0 z-[999] bg-ink/95 outline-none backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : tokens.duration.base, ease: tokens.ease.luxe }}
            onClick={close}
          >
            {/* cross-fading image (near full-size, centred) */}
            <AnimatePresence>
              <motion.img
                key={open}
                src={active.src}
                alt={active.alt}
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                onPointerEnter={() => setPaused(true)}
                onPointerLeave={() => setPaused(false)}
                className="absolute inset-0 m-auto max-h-[86vh] max-w-[92vw] select-none rounded-md object-contain shadow-2xl"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: kb.from.scale, x: kb.from.x, y: kb.from.y }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, scale: kb.to.scale, x: kb.to.x, y: kb.to.y }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: reduced ? 0 : 0.7, ease: tokens.ease.luxe },
                  scale: { duration: 7.5, ease: 'easeOut' },
                  x: { duration: 7.5, ease: 'easeOut' },
                  y: { duration: 7.5, ease: 'easeOut' },
                }}
              />
            </AnimatePresence>

            {/* close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-gold hover:text-gold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* mute toggle */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setMuted((m) => !m)
              }}
              aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
              aria-pressed={!muted}
              className="absolute right-[4.6rem] top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-gold hover:text-gold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                {muted ? (
                  <>
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </>
                ) : (
                  <>
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                  </>
                )}
              </svg>
            </button>

            {/* prev / next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-gold hover:text-gold sm:left-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-gold hover:text-gold sm:right-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* caption + counter */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-2 px-6 pb-7">
              <p className="max-w-2xl text-center text-sm font-light text-text/85">
                {active.alt}
                <span className="ml-3 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted">
                  {(open ?? 0) + 1} / {images.length}
                </span>
              </p>
            </div>

            {/* auto-advance progress — restarts per slide; hidden while paused */}
            {!reduced && !paused && (
              <div className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-line/30">
                <motion.div
                  key={open}
                  className="h-full bg-gold"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: ADVANCE_MS / 1000, ease: 'linear' }}
                />
              </div>
            )}
          </motion.div>
        )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
