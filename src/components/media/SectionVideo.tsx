/**
 * SectionVideo — poster-first background video for section panels.
 *
 * Video is the deck's primary storytelling medium (brief requirement). This
 * renders the poster immediately, only attaches the <video> source, and plays
 * muted/looped while the section is in view — pausing when it scrolls away to
 * save battery/bandwidth. Honours reduced motion (poster only).
 *
 * Until real per-section clips are produced, sections fall back to a StockImage
 * backdrop; pass a real `src` here to upgrade any section to true background
 * video with zero structural change.
 */
import { useEffect, useRef } from 'react'
import { useInViewport } from '@/hooks/useInViewport'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cx } from '@/lib/utils'

interface SectionVideoProps {
  src: string
  poster: string
  className?: string
}

export function SectionVideo({ src, poster, className }: SectionVideoProps) {
  const [ref, inView] = useInViewport<HTMLVideoElement>('100px')
  const videoRef = ref as React.MutableRefObject<HTMLVideoElement | null>
  const reduced = useReducedMotion()
  const loaded = useRef(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v || reduced) return
    if (inView) {
      if (!loaded.current) {
        v.src = src
        loaded.current = true
      }
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [inView, src, reduced, videoRef])

  return (
    <video
      ref={videoRef}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      className={cx('absolute inset-0 h-full w-full object-cover', className)}
    />
  )
}
