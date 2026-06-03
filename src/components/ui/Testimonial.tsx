/**
 * Testimonial — a pull-quote (social proof) tied to a commercial path. Place
 * beside the relevant CTA so it nudges at the decision moment.
 */
import { property } from '@/content/property'
import type { CommercialId } from '@/content/types'
import { cx } from '@/lib/utils'

export function testimonialFor(id: CommercialId) {
  return property.proof.testimonials.find((t) => t.for === id)
}

export function Testimonial({ id, className }: { id: CommercialId; className?: string }) {
  const item = testimonialFor(id)
  if (!item) return null
  return (
    <figure className={cx('max-w-2xl', className)}>
      <blockquote className="legible font-display text-[var(--t-h3)] font-light leading-tight text-text/90">
        <span className="text-gold">“</span>
        {item.quote}
        <span className="text-gold">”</span>
      </blockquote>
      <figcaption className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-gold">
        — {item.who}
      </figcaption>
    </figure>
  )
}
