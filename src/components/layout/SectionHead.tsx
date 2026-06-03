/**
 * SectionHead — eyebrow (with an animated gold rule) + headline + lede,
 * consistent across all sections. The headline wrapper carries `${id}-title`
 * and tabIndex=-1 so the DeckShell can move focus here on section change.
 */
import { motion } from 'framer-motion'
import { SplitText } from '@/components/primitives/SplitText'
import { Reveal } from '@/components/primitives/Reveal'
import { motion as tokens } from '@/design/tokens'
import { cx } from '@/lib/utils'

interface SectionHeadProps {
  id: string
  eyebrow: string
  title: string
  lede?: string
  className?: string
}

export function SectionHead({ id, eyebrow, title, lede, className }: SectionHeadProps) {
  return (
    <div className={cx('max-w-4xl', className)}>
      <div className="flex items-center gap-4">
        <motion.span
          className="block h-px bg-gold"
          initial={{ width: 0 }}
          animate={{ width: 44 }}
          transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: 0.1 }}
        />
        <span className="eyebrow">{eyebrow}</span>
      </div>

      <div id={`${id}-title`} tabIndex={-1} className="mt-5 outline-none">
        <SplitText
          as="h2"
          text={title}
          className="legible font-display font-medium text-[var(--t-display)] leading-[0.95]"
        />
      </div>

      {lede && (
        <Reveal delay={0.15}>
          <p className="legible mt-6 max-w-2xl text-[var(--t-lead)] font-light text-text/85">{lede}</p>
        </Reveal>
      )}
    </div>
  )
}
