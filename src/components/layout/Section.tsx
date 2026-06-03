/**
 * Section — the full-screen panel frame every deck section is built on.
 *
 * Provides: the backdrop layer (video/image), a legibility scrim, optional
 * grain, and a centered content stage. The panel is exactly one viewport tall
 * and NEVER scrolls — its content is auto-scaled to fit the space between the
 * top bar and bottom nav via <AutoFit>. This is the "slide-like" unit that makes
 * the experience read as a deck, not a webpage.
 */
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { AutoFit } from '@/components/layout/AutoFit'
import { motion as tokens } from '@/design/tokens'
import { cx } from '@/lib/utils'

interface SectionProps {
  id: string
  children: ReactNode
  /** Backdrop media (StockImage / SectionVideo). Rendered full-bleed behind. */
  backdrop?: ReactNode
  /** Scrim weighting — where the dark gradient concentrates for text legibility. */
  scrim?: 'bottom' | 'left' | 'center' | 'full'
  align?: 'center' | 'bottom'
  className?: string
  grain?: boolean
}

// Directional scrim concentrated where the text column sits. Paired with a
// universal darken + bottom anchor below so copy reads on any photo.
const scrimClass: Record<NonNullable<SectionProps['scrim']>, string> = {
  bottom: 'bg-gradient-to-t from-ink via-ink/70 to-transparent',
  left: 'bg-gradient-to-r from-ink via-ink/80 to-transparent',
  center: 'bg-gradient-to-b from-ink/85 via-ink/45 to-ink/90',
  full: 'bg-ink/60',
}

export function Section({
  id,
  children,
  backdrop,
  scrim = 'bottom',
  align = 'center',
  className,
  grain = true,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(
        'relative isolate h-full w-full overflow-hidden bg-ink',
        grain && 'grain',
        className,
      )}
    >
      {backdrop && (
        <div className="absolute inset-0 -z-10">
          {backdrop}
          {/* universal cinematic darken so any photo reads as a dark hero */}
          <div className="absolute inset-0 bg-ink/55" />
          {/* directional scrim under the text column */}
          <div className={cx('absolute inset-0', scrimClass[scrim])} />
          {/* top + bottom anchors: headline (upper) and nav (lower) never sit on a bright spot */}
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
        </div>
      )}

      {/* Stage fills the viewport minus chrome; AutoFit scales content to fit it. */}
      <div
        className="stage relative z-10 flex h-full w-full flex-col"
        style={{ paddingTop: 'var(--deck-pad-top)', paddingBottom: 'var(--deck-pad-bottom)' }}
      >
        <motion.div
          className="flex h-full w-full flex-col"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe }}
        >
          <AutoFit align={align === 'bottom' ? 'bottom' : 'center'}>{children}</AutoFit>
        </motion.div>
      </div>
    </section>
  )
}
