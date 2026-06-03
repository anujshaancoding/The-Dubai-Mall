/**
 * SplitText — the signature headline reveal. Splits text into words and
 * staggers each up from a clipped mask (the "editorial" entrance you see on
 * Apple/luxury sites). Pure Framer Motion. Accessible: the full string is on
 * the parent via aria-label; the animated spans are aria-hidden.
 */
import { motion, type Variants } from 'framer-motion'
import { motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface SplitTextProps {
  text: string
  by?: 'word' | 'char'
  className?: string
  delay?: number
  stagger?: number
  as?: 'h1' | 'h2' | 'h3' | 'p'
}

export function SplitText({
  text,
  by = 'word',
  className,
  delay = 0,
  stagger = tokens.stagger.base,
  as = 'h2',
}: SplitTextProps) {
  const reduced = useReducedMotion()
  const tokensList = by === 'char' ? Array.from(text) : text.split(' ')
  const Tag = motion[as] as typeof motion.h2

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: delay } },
  }
  const child: Variants = {
    hidden: { y: reduced ? 0 : '110%' },
    show: { y: '0%', transition: { duration: tokens.duration.cinematic, ease: tokens.ease.luxe } },
  }

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      aria-label={text}
    >
      {tokensList.map((tok, i) => (
        <span
          key={i}
          aria-hidden
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
        >
          <motion.span variants={child} style={{ display: 'inline-block', willChange: 'transform' }}>
            {tok}
            {by === 'word' && i < tokensList.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
