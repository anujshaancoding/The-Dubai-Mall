import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref + whether that element is currently intersecting the viewport.
 * Used by SectionVideo to play only while visible (and pause otherwise).
 */
export function useInViewport<T extends Element = HTMLDivElement>(rootMargin = '0px') {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin,
      threshold: 0.01,
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [rootMargin])

  return [ref, inView] as const
}
