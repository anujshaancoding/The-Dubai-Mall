/**
 * AutoFit — the no-scroll guarantee for a true Digideck.
 *
 * A deck has no scrollbars: every section is exactly one screen. But content
 * density varies and viewport heights vary wildly (a 13" laptop vs. a 27"
 * display). Rather than hand-tune each section per breakpoint, AutoFit measures
 * its content's natural size against the space it's given and, if the content is
 * taller (or wider) than that space, applies a uniform `transform: scale()` so
 * it always fits — no overflow, no scrollbar, ever.
 *
 * How it stays stable (no feedback loop):
 *  - the content lays out at its natural size (width:100% of the slot), and we
 *    read `offsetWidth/offsetHeight`, which CSS transforms do NOT affect — so
 *    scaling the box never changes the measurement that drives the scale.
 *  - a ResizeObserver on the slot + content + a fonts.ready pass recompute on
 *    any reflow (resize, font swap, content change).
 *
 * Scale only ever shrinks (capped at 1) — content is never blown up past its
 * designed size.
 */
import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '@/lib/utils'

interface AutoFitProps {
  children: ReactNode
  /** Vertical placement of the (possibly shrunk) content within the slot. */
  align?: 'center' | 'top' | 'bottom'
  className?: string
}

const justify: Record<NonNullable<AutoFitProps['align']>, string> = {
  center: 'justify-center',
  top: 'justify-start',
  bottom: 'justify-end',
}

export function AutoFit({ children, align = 'center', className }: AutoFitProps) {
  const slotRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  const measure = useCallback(() => {
    const slot = slotRef.current
    const content = contentRef.current
    if (!slot || !content) return
    const availH = slot.clientHeight
    const availW = slot.clientWidth
    // offset* ignores our own transform, so this is the natural, pre-scale size.
    const naturalH = content.offsetHeight
    const naturalW = content.offsetWidth
    if (!availH || !naturalH) return
    // 0.5px slack absorbs sub-pixel rounding so we don't shrink for ~nothing.
    const next = Math.min(1, (availH + 0.5) / naturalH, (availW + 0.5) / naturalW)
    setScale(next > 0 ? next : 1)
  }, [])

  useLayoutEffect(() => {
    measure()
    const slot = slotRef.current
    const content = contentRef.current
    if (!slot || !content) return
    const ro = new ResizeObserver(measure)
    ro.observe(slot)
    ro.observe(content)
    // Web-font swap changes text metrics after first paint — re-measure then.
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [measure])

  return (
    <div ref={slotRef} className={cx('flex h-full w-full flex-col overflow-hidden', justify[align], className)}>
      <div
        ref={contentRef}
        style={{ transform: `scale(${scale})`, transformOrigin: align === 'center' ? 'center center' : `center ${align}` }}
        className="w-full will-change-transform"
      >
        {children}
      </div>
    </div>
  )
}
