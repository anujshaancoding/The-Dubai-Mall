/**
 * Stagger / StaggerItem — the mount-based entrance cascade for the no-scroll
 * sub-decks (modules).
 *
 * Where Reveal fires on viewport entry (right for the scrolling main deck), this
 * fires on MOUNT — which is exactly when a module slide swaps in via
 * AnimatePresence. So every block lifts + fades in, in sequence, on each slide
 * change, instead of appearing all at once over a flat panel.
 *
 * Composable: a Stagger can carry layout classes (use it AS the grid so its
 * cards become the staggered children) and can be nested — each Stagger drives
 * its own direct StaggerItem children on its own mount. Reduced motion resolves
 * to a quick, motionless fade.
 */
import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface StaggerProps {
  children: ReactNode
  className?: string
  /** Seconds between each child's start. */
  stagger?: number
  /** Seconds before the first child starts. */
  delay?: number
}

export function Stagger({ children, className, stagger = tokens.stagger.base, delay = 0 }: StaggerProps) {
  const reduced = useReducedMotion()
  const variants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduced ? 0.015 : stagger,
        delayChildren: reduced ? 0 : delay,
      },
    },
  }
  return (
    <motion.div className={className} variants={variants} initial="hidden" animate="show">
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
  /** Lift distance in px (ignored under reduced motion). */
  y?: number
  as?: 'div' | 'li' | 'span'
}

export function StaggerItem({ children, className, y = 24, as = 'div' }: StaggerItemProps) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div
  const variants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? tokens.duration.micro : tokens.duration.slow,
        ease: tokens.ease.luxe,
      },
    },
  }
  // No initial/animate here: the item inherits the parent Stagger's label
  // ("hidden" → "show") so the parent's staggerChildren controls its timing.
  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  )
}
