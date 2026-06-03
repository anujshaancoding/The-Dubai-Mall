/**
 * Counter — animates a number up to its target when it enters view. Used for
 * the "feel the scale" stats. Uses Framer Motion's animate() on a motion value
 * so it's rAF-driven and respects reduced motion (snaps to final).
 */
import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { compact } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CounterProps {
  value: number
  /** Pre-formatted display string; if present, we count to value but render this at the end. */
  display?: string
  duration?: number
  className?: string
}

export function Counter({ value, display, duration = 2, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduced) {
      node.textContent = display ?? compact(value)
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = display ? formatTowards(v, value, display) : compact(Math.round(v))
      },
      onComplete: () => {
        node.textContent = display ?? compact(value)
      },
    })
    return () => controls.stop()
  }, [inView, value, display, duration, reduced])

  return <span ref={ref} className={className}>0</span>
}

/** Interpolates a pre-formatted display by scaling its leading number. */
function formatTowards(current: number, target: number, display: string): string {
  const ratio = target === 0 ? 1 : current / target
  return display.replace(/[\d.,]+/, (m) => {
    const n = parseFloat(m.replace(/,/g, ''))
    const scaled = n * ratio
    const decimals = m.includes('.') ? 1 : 0
    return scaled.toLocaleString(undefined, { maximumFractionDigits: decimals })
  })
}
