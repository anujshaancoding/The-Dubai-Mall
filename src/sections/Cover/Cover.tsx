/**
 * COVER / INTRO GATE — a two-phase film.
 *
 *  Phase 1 · TITLE   A short, ambient clip of the property loops behind the
 *                    wordmark (rich animated serif, layered shadow). One action:
 *                    START.
 *  Phase 2 · TOUR    The longer guided film plays once. A SKIP TOUR control and
 *                    a progress line are the only chrome; when the film ends (or
 *                    the viewer skips) we enter the deck.
 *
 * Resilience: the poster sits under both phases, and reduced-motion / blocked-
 * YouTube viewers get the poster + controls with no broken layout.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LocalVideo } from '@/components/media/LocalVideo'
import { StockImage } from '@/components/media/StockImage'
import { useDeck } from '@/state/store'
import { property } from '@/content/property'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motion as tokens } from '@/design/tokens'
import { firstSection } from '@/deck/sections'
import { unlockAudio, playWhoosh, playType, playDing } from '@/lib/sfx'

type Phase = 'gate' | 'title' | 'tour'

export default function Cover() {
  const navigate = useNavigate()
  const enter = useDeck((s) => s.enter)
  const reduced = useReducedMotion()
  const { hero, name, shortName, location, thesis } = property
  const base = import.meta.env.BASE_URL
  // 4K webm first (Chrome/Firefox/Edge), 1080p mp4 fallback (Safari). The codecs
  // hint makes Safari skip the VP9 webm cleanly instead of failing on it.
  const videoSources = [
    ...(hero.videoHd ? [{ src: `${base}${hero.videoHd}`, type: 'video/webm; codecs="vp9, opus"' }] : []),
    { src: `${base}${hero.video}`, type: 'video/mp4' },
  ]

  const [phase, setPhase] = useState<Phase>('gate')
  const [soundOn, setSoundOn] = useState(false)
  const [tourPlaying, setTourPlaying] = useState(false)
  const [tourMuted, setTourMuted] = useState(true)

  const tourSeconds = Math.max(8, (hero.tourEnd ?? 80) - (hero.tourStart ?? 0))

  // Title intro choreography (seconds): words slide in (alternating sides) →
  // thesis types → header + START fade in. Reduced motion shows it all at once.
  const wordDur = 0.7
  const wordDelays = { the: 0.25, dubai: 0.6, mall: 0.95 }
  const charMs = 55
  const thesisStart = reduced ? 0 : 1.85
  const afterIntro = reduced ? 0 : thesisStart + (thesis.length * charMs) / 1000 + 0.2

  // The entry gate's single tap: unlock audio (must be inside the gesture) and
  // begin the animated intro — guarantees the slide/typewriter SFX can sound.
  const beginIntro = () => {
    unlockAudio()
    setSoundOn(true)
    setPhase('title')
  }
  const startTour = () => setPhase('tour')
  const enterDeck = () => {
    enter()
    navigate(`/deck/${firstSection.path}`)
  }

  // Unlock audio on the first user gesture so the intro SFX can sound (autoplay policy).
  useEffect(() => {
    const unlock = () => unlockAudio()
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  // A whoosh as each wordmark word slides in (title phase, motion enabled).
  useEffect(() => {
    if (reduced || phase !== 'title') return
    const timers = [
      window.setTimeout(playWhoosh, wordDelays.the * 1000),
      window.setTimeout(playWhoosh, wordDelays.dubai * 1000),
      window.setTimeout(playWhoosh, wordDelays.mall * 1000),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, phase])

  return (
    <div className="relative h-screen-d w-full overflow-hidden bg-ink">
      {/* poster base — always present under both phases */}
      <StockImage src={hero.poster.src} alt={hero.poster.alt} eager className="opacity-70" />

      {/* ── PHASE 0 · ENTRY GATE — one tap unlocks audio + starts the intro ── */}
      <AnimatePresence>
        {phase === 'gate' && (
          <motion.div
            key="gate"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-ink"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe }}
            onClick={beginIntro}
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: 0.2 }}
              className="stage absolute inset-x-0 top-0 flex items-center justify-between py-7"
            >
              <span className="eyebrow">{hero.kicker}</span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                {location.city} · {location.country}
              </span>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: 0.35 }}
              className="flex flex-col items-center gap-6"
            >
              <button
                type="button"
                autoFocus
                onClick={(e) => {
                  e.stopPropagation()
                  beginIntro()
                }}
                aria-label="Enter the experience with sound"
                className="group relative inline-flex items-center gap-4 rounded-full border border-text/30 bg-ink/20 px-14 py-5 backdrop-blur-sm transition-colors duration-500 hover:border-gold hover:bg-gold"
              >
                {!reduced && (
                  <motion.span
                    className="pointer-events-none absolute inset-0 rounded-full border border-gold/40"
                    animate={{ scale: [1, 1.18], opacity: [0.5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <span className="font-mono text-[0.85rem] uppercase tracking-[0.45em] text-text transition-colors duration-500 group-hover:text-ink">
                  Enter
                </span>
                <span className="text-text transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink">
                  →
                </span>
              </button>
              <span className="flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.26em] text-muted">
                <SoundIcon muted={false} />
                Best experienced with sound
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PHASE 1 · TITLE ─────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'title' && (
          <motion.div
            key="title"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe }}
          >
            {/* film — visible only through the giant wordmark below */}
            {!reduced && (
              <LocalVideo sources={videoSources} start={hero.titleStart} end={hero.titleEnd} loop />
            )}

            {/* GIANT WORDMARK as a knockout mask: the film shows INSIDE the
                letters, solid ink everywhere else. Each word slides in from an
                alternating side (THE ←, DUBAI →, MALL ←) over the black screen. */}
            <svg className="absolute inset-0 z-[5] h-full w-full" role="img" aria-label={name}>
              <defs>
                <mask id="dm-knockout">
                  <rect width="100%" height="100%" fill="#fff" />
                  <motion.g
                    initial={reduced ? false : { x: -380, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: wordDur, ease: tokens.ease.luxe, delay: wordDelays.the }}
                  >
                    <text x="50%" y="22%" textAnchor="middle" dominantBaseline="middle" fill="#000" className="cover-word">THE</text>
                  </motion.g>
                  <motion.g
                    initial={reduced ? false : { x: 380, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: wordDur, ease: tokens.ease.luxe, delay: wordDelays.dubai }}
                  >
                    <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle" fill="#000" className="cover-word">DUBAI</text>
                  </motion.g>
                  <motion.g
                    initial={reduced ? false : { x: -380, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: wordDur, ease: tokens.ease.luxe, delay: wordDelays.mall }}
                  >
                    <text x="50%" y="70%" textAnchor="middle" dominantBaseline="middle" fill="#000" className="cover-word">MALL</text>
                  </motion.g>
                </mask>
              </defs>
              <rect width="100%" height="100%" fill="#08090A" mask="url(#dm-knockout)" />
            </svg>
            <div className="pointer-events-none absolute inset-0 z-[6] vignette" />

            {/* top bar — fades in after the intro */}
            <motion.header
              initial={reduced ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: afterIntro }}
              className="stage absolute inset-x-0 top-0 z-20 flex items-center justify-between py-7"
            >
              <span className="eyebrow">{hero.kicker}</span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                {location.city} · {location.country}
              </span>
            </motion.header>

            {/* thesis (types) + START (fades in last) — on the ink surround */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-5 px-6 pb-10 text-center">
              <Typewriter
                text={thesis}
                startDelay={thesisStart}
                charMs={charMs}
                reduced={reduced}
                onCharacter={reduced ? undefined : playType}
                onComplete={reduced ? undefined : playDing}
                className="min-h-[1.6em] max-w-2xl text-[clamp(0.9rem,1.4vw,1.3rem)] uppercase tracking-[0.32em] text-text/85"
                style={{ fontWeight: 100 }}
              />
              <motion.button
                onClick={startTour}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: afterIntro + 0.15 }}
                whileHover={reduced ? {} : { scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="group start-glow relative inline-flex items-center gap-4 rounded-full border border-text/30 bg-ink/20 px-12 py-4 backdrop-blur-sm transition-colors duration-500 hover:border-gold hover:bg-gold"
                aria-label="Start the experience"
              >
                <span className="relative font-mono text-[0.85rem] uppercase tracking-[0.45em] text-text transition-colors duration-500 group-hover:text-ink">
                  Start
                </span>
                <span className="relative text-text transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink">
                  <span className="start-arrow">→</span>
                </span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PHASE 2 · TOUR ──────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'tour' && (
          <motion.div
            key="tour"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe }}
          >
            {reduced ? (
              // No autoplay film under reduced motion — go straight in.
              <ReducedTour onEnter={enterDeck} shortName={shortName} />
            ) : (
              <LocalVideo
                sources={videoSources}
                start={hero.tourStart}
                end={hero.tourEnd}
                loop={false}
                muted={tourMuted}
                onPlaying={() => {
                  setTourPlaying(true)
                  // entered via the sound gate → unmute once playback is safely under way
                  if (soundOn) setTourMuted(false)
                }}
                onEnded={enterDeck}
              />
            )}

            {/* light touch of legibility for the chrome only */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/80 to-transparent" />

            {/* tour label */}
            <div className="stage absolute inset-x-0 top-0 z-20 flex items-center justify-between py-7">
              <span className="flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-text/80">
                <span className={`h-1.5 w-1.5 rounded-full bg-gold ${reduced ? '' : 'aud-pulse'}`} />
                Guided tour · {shortName}
              </span>
            </div>

            {/* SKIP TOUR — bottom right, with the sound toggle stacked above it */}
            <div className="stage absolute inset-x-0 bottom-0 z-20 flex items-end justify-between pb-9">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                {location.city} · {location.country}
              </span>
              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => setTourMuted((m) => !m)}
                  className="group inline-flex h-12 w-56 items-center justify-center gap-2.5 rounded-full border border-text/30 bg-ink/30 backdrop-blur-sm transition-colors duration-300 hover:border-gold"
                  aria-label={tourMuted ? 'Unmute the tour' : 'Mute the tour'}
                  aria-pressed={!tourMuted}
                >
                  <SoundIcon muted={tourMuted} />
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-text/85 transition-colors group-hover:text-gold">
                    {tourMuted ? 'Sound off' : 'Sound on'}
                  </span>
                </button>
                <button
                  onClick={enterDeck}
                  className="group inline-flex h-12 w-56 items-center justify-center gap-3 rounded-full border border-text/30 bg-ink/30 backdrop-blur-sm transition-colors duration-500 hover:border-gold hover:bg-gold"
                  aria-label="Skip the tour and enter the deck"
                >
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-text transition-colors duration-500 group-hover:text-ink">
                    Skip tour
                  </span>
                  <span className="text-text transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink">
                    →
                  </span>
                </button>
              </div>
            </div>

            {/* progress line — fills across the tour window once frames roll */}
            <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-line/40">
              {tourPlaying && (
                <motion.div
                  className="h-full bg-gold"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: tourSeconds, ease: 'linear' }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Typewriter — reveals `text` one character at a time after `startDelay`, with a
   blinking caret. Reduced motion shows the full line immediately. */
function Typewriter({
  text,
  startDelay,
  charMs,
  reduced,
  onCharacter,
  onComplete,
  className,
  style,
}: {
  text: string
  startDelay: number
  charMs: number
  reduced: boolean
  onCharacter?: (char: string) => void
  onComplete?: () => void
  className?: string
  style?: CSSProperties
}) {
  const [n, setN] = useState(reduced ? text.length : 0)
  const [started, setStarted] = useState(reduced)
  const [done, setDone] = useState(reduced)
  const onCharRef = useRef(onCharacter)
  const onCompleteRef = useRef(onComplete)
  onCharRef.current = onCharacter
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (reduced) return
    let i = 0
    const timers: number[] = []
    const tick = () => {
      i += 1
      setN(i)
      onCharRef.current?.(text[i - 1])
      if (i >= text.length) {
        setDone(true)
        onCompleteRef.current?.()
        return
      }
      // irregular, human cadence: base interval ± up to 40% jitter
      const next = charMs + (Math.random() * 2 - 1) * (charMs * 0.4)
      timers.push(window.setTimeout(tick, Math.max(18, next)))
    }
    const startTimer = window.setTimeout(() => {
      setStarted(true)
      tick()
    }, startDelay * 1000)
    timers.push(startTimer)
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [text, startDelay, charMs, reduced])

  return (
    <p className={className} style={style} aria-label={text}>
      {started ? text.slice(0, n) : ''}
      {started && !done && (
        <span className="ml-1 inline-block w-[0.45ch] animate-pulse text-gold" aria-hidden>
          |
        </span>
      )}
    </p>
  )
}

/* Speaker icon that shows a mute slash when muted. */
function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="text-gold" aria-hidden>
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
  )
}

/* Reduced-motion fallback for phase 2 — a calm card instead of an autoplay film. */
function ReducedTour({ onEnter, shortName }: { onEnter: () => void; shortName: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-ink/40">
      <div className="text-center">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-muted">{shortName}</p>
        <button
          onClick={onEnter}
          className="mt-5 inline-flex items-center gap-3 rounded-full bg-gold px-9 py-4 font-mono text-[0.75rem] uppercase tracking-[0.28em] text-ink"
        >
          Enter the deck →
        </button>
      </div>
    </div>
  )
}
