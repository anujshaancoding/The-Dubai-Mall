/**
 * Reveal — the workhorse entrance. Fades + lifts its children into view once.
 * Honours reduced motion (renders final state). Built on Framer Motion's
 * `whileInView` so it's declarative and cheap.
 */
import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  as?: 'div' | 'span' | 'li' | 'section'
  className?: string
  once?: boolean
  amount?: number
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  as = 'div',
  className,
  once = true,
  amount = 0.35,
}: RevealProps) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  const variants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: tokens.duration.slow, ease: tokens.ease.luxe, delay },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </MotionTag>
  )
}
