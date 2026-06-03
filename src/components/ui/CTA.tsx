/**
 * CTA — the deck's single call-to-action affordance. Every section ends in one.
 * `to` → internal route (deep-dive module); `href` → external (mailto, etc.).
 * Filled gold = primary conversion; outline = secondary.
 */
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cx } from '@/lib/utils'

interface CTAProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: 'solid' | 'outline'
  onClick?: () => void
  className?: string
}

const base =
  'group inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.18em] transition-all duration-500 ease-[var(--e-luxe)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold'
const variants = {
  solid: 'bg-gold text-ink hover:bg-gold-bright hover:gap-4',
  outline: 'border border-line text-text hover:border-gold hover:text-gold hover:gap-4',
}

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
    </>
  )
}

export function CTA({ children, to, href, variant = 'solid', onClick, className }: CTAProps) {
  const cls = cx(base, variants[variant], className)
  if (to) {
    return (
      <Link to={to} onClick={onClick} className={cls} data-cta>
        <Inner>{children}</Inner>
      </Link>
    )
  }
  return (
    <a href={href} onClick={onClick} className={cls} data-cta>
      <Inner>{children}</Inner>
    </a>
  )
}
