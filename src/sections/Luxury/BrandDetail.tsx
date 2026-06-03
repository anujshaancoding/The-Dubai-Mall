/**
 * BrandDetail — a per-maison "investment case" mini-deck that drops in from the
 * TOP over the Luxury section (mirroring the deck→module depth transition), then
 * exits back up. Frames each tenant — across categories — as a profitable
 * investment: what was invested, the revenue it generates, the margin it makes.
 *
 * All figures are illustrative/modelled for this prototype (real per-store
 * financials are not public). Esc closes; the key handler runs in the CAPTURE
 * phase so it preempts the DeckShell's section-arrow nav. Reduced motion drops
 * the slide for a fade.
 */
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AutoFit } from '@/components/layout/AutoFit'
import { StockImage } from '@/components/media/StockImage'
import { Stagger, StaggerItem } from '@/components/primitives/Stagger'
import { CTA } from '@/components/ui/CTA'
import { BrandLogo } from '@/components/ui/BrandLogo'
import type { BrandProfile } from '@/content/types'
import { moduleHref } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { motion as tokens } from '@/design/tokens'

interface Props {
  brand: string
  profile: BrandProfile
  onClose: () => void
}

export function BrandDetail({ brand, profile, onClose }: Props) {
  const reduced = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)

  // Esc closes — capture phase so the deck's window-level arrows don't also fire.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${brand} — investment case`}
      className="fixed inset-0 z-[900] overflow-hidden bg-ink"
      initial={reduced ? { opacity: 0 } : { y: '-100%' }}
      animate={{ y: 0, opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: reduced ? 0.2 : 0.6, ease: tokens.ease.power }}
    >
      {/* atmospheric backdrop */}
      <div className="absolute inset-0 -z-10">
        <StockImage src={STOCK.fashionAvenueLV} alt="" eager className="opacity-40" position="center" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/70" />
      </div>

      <div className="stage relative z-10 flex h-full flex-col py-6 sm:py-8">
        {/* top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-gold" />
            <span className="eyebrow">Investment Case · {profile.category}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close — back to Fashion Avenue"
            className="flex items-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-text/80 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full px-2 py-1"
          >
            Close
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
          </button>
        </div>

        {/* body */}
        <div className="min-h-0 flex-1">
          <AutoFit align="center">
            <Stagger className="mx-auto grid max-w-6xl gap-x-16 gap-y-9 lg:grid-cols-[1fr_1.05fr]" delay={reduced ? 0 : 0.2}>
              {/* identity + narrative */}
              <div>
                <StaggerItem>
                  <div className="text-gold text-[clamp(2.2rem,5.5vw,4rem)] leading-none">
                    <BrandLogo brand={brand} />
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                    {profile.since} · {profile.investment}
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <p className="legible mt-5 max-w-xl text-[var(--t-lead)] font-light text-text/85">{profile.blurb}</p>
                </StaggerItem>
                <StaggerItem>
                  <div className="mt-7 flex items-center gap-4 border-l-2 border-gold pl-5">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold">Return</span>
                    <p className="legible font-display text-[clamp(1.1rem,2vw,1.5rem)] leading-snug text-text">{profile.profitNote}</p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <CTA to={moduleHref('lease')}>Lease a flagship</CTA>
                    <button
                      type="button"
                      onClick={onClose}
                      className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-text/70 transition-colors hover:text-gold"
                    >
                      ↑ Back to Fashion Avenue
                    </button>
                  </div>
                </StaggerItem>
              </div>

              {/* the figures */}
              <div className="lg:pl-6">
                <StaggerItem>
                  <span className="eyebrow">The Numbers</span>
                </StaggerItem>
                <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line/70 bg-line/20">
                  {profile.metrics.map((m) => (
                    <StaggerItem key={m.label}>
                      <div className="h-full bg-ink/40 px-5 py-6">
                        <div className="legible font-display font-medium leading-none text-[clamp(1.8rem,3.6vw,3rem)] text-gold">
                          {m.value}
                        </div>
                        <div className="mt-2.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-text/70">
                          {m.label}
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </div>
                <StaggerItem>
                  <p className="mt-3 text-[0.64rem] leading-snug text-muted/80">
                    Figures are illustrative and modelled for this prototype — not actual brand financials.
                  </p>
                </StaggerItem>
              </div>
            </Stagger>
          </AutoFit>
        </div>
      </div>
    </motion.div>
  )
}
