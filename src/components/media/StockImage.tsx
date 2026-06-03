/**
 * StockImage — a cover-fit image on a solid ink base so there is never a flash
 * of empty/edge colour while it loads. Fades in on load for a premium settle.
 * `eager` is used for the active section's backdrop (above the fold).
 */
import { useState } from 'react'
import { cx } from '@/lib/utils'

interface StockImageProps {
  src: string
  alt?: string
  /** Load immediately (above-the-fold backdrops). Otherwise lazy. */
  eager?: boolean
  /** Applied to the <img> — e.g. dim/scale/hover treatments. */
  className?: string
  /** object-position, e.g. 'center', 'top'. */
  position?: string
}

export function StockImage({ src, alt = '', eager = false, className, position = 'center' }: StockImageProps) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div
      className={cx(
        'absolute inset-0 overflow-hidden bg-ink transition-opacity duration-700 ease-out',
        loaded ? 'opacity-100' : 'opacity-0',
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        style={{ objectPosition: position }}
        className={cx('h-full w-full select-none object-cover', className)}
      />
    </div>
  )
}
