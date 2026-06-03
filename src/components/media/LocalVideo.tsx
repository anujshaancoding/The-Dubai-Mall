/**
 * LocalVideo — a self-hosted background film (replaces the YouTube embed).
 *
 * Why local: no buffering, works fully offline, and a native <video> has zero
 * player chrome — so the cover never flashes a play/pause control. Supports the
 * same [start,end] windowing the cover relies on:
 *  - a looping title clip (loops just the window via seek-back), and
 *  - a play-once tour clip (fires onEnded at the window end → enters the deck).
 *
 * Mute is controllable for the tour's sound toggle (autoplay still requires the
 * video to START muted).
 */
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/lib/utils'

interface VideoSource {
  src: string
  /** MIME (+ codecs) so the browser can pick: 4K webm first, mp4 fallback. */
  type: string
}

interface Props {
  /** Ordered sources — first the browser can play wins (e.g. 4K webm, then mp4). */
  sources: VideoSource[]
  start?: number
  end?: number
  /** Loop the [start,end] window (default). Set false for a play-once clip. */
  loop?: boolean
  muted?: boolean
  onEnded?: () => void
  onPlaying?: () => void
  className?: string
}

export function LocalVideo({ sources, start = 0, end, loop = true, muted = true, onEnded, onPlaying, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  const onEndedRef = useRef(onEnded)
  const onPlayingRef = useRef(onPlaying)
  onEndedRef.current = onEnded
  onPlayingRef.current = onPlaying
  const sourceKey = sources.map((s) => s.src).join('|')

  // Start at the window's beginning once metadata is known.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const seekStart = () => {
      try {
        if (start > 0) v.currentTime = start
      } catch {
        /* noop */
      }
    }
    if (v.readyState >= 1) seekStart()
    v.addEventListener('loadedmetadata', seekStart)
    return () => v.removeEventListener('loadedmetadata', seekStart)
  }, [start, sourceKey])

  // Apply mute changes without reloading the element.
  useEffect(() => {
    const v = ref.current
    if (v) v.muted = muted
  }, [muted])

  const handleTimeUpdate = () => {
    const v = ref.current
    if (!v || end == null) return
    if (v.currentTime >= end) {
      if (loop) {
        v.currentTime = start
        v.play().catch(() => {})
      } else {
        onEndedRef.current?.()
      }
    }
  }

  const handleEnded = () => {
    const v = ref.current
    if (!v) return
    // Natural end (clip shorter than `end`, or no window): loop or finish.
    if (loop) {
      v.currentTime = start
      v.play().catch(() => {})
    } else {
      onEndedRef.current?.()
    }
  }

  return (
    <video
      ref={ref}
      autoPlay
      muted={muted}
      playsInline
      preload="auto"
      // Native loop only when there's no custom end window to honour.
      loop={loop && end == null}
      onTimeUpdate={handleTimeUpdate}
      onEnded={handleEnded}
      onPlaying={() => {
        setReady(true)
        onPlayingRef.current?.()
      }}
      aria-hidden
      className={cx(
        'pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out',
        ready ? 'opacity-100' : 'opacity-0',
        className,
      )}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  )
}
