/**
 * 08 · CHOOSE YOUR PATH — the conversion fork. Not a closing slide: three
 * full-height portals (Lease · Sponsorship · Events). Hovering one expands it
 * and recedes the others (the "doorway" feeling). Each opens its deep-dive
 * module — the expandable architecture made tangible.
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { StockImage } from '@/components/media/StockImage'
import { SplitText } from '@/components/primitives/SplitText'
import { PressRow } from '@/components/ui/PressRow'
import { property } from '@/content/property'
import type { CommercialId } from '@/content/types'
import { moduleHref, preloadModule } from '@/deck/modules'
import { STOCK } from '@/lib/placeholder'
import { useDeck } from '@/state/store'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cx } from '@/lib/utils'

const portalImg: Record<CommercialId, string> = {
  lease: STOCK.portalLease,
  sponsorship: STOCK.portalSponsorship,
  events: STOCK.portalEvents,
}

export default function ChoosePath() {
  const [hover, setHover] = useState<string | null>(null)
  const openPortal = useDeck((s) => s.openPortal)
  const reduced = useReducedMotion()

  // Intercept a plain left-click to run the image-expand "magic move" (App's
  // PortalExpand handles the morph + navigation). Modified clicks (new tab) and
  // reduced-motion fall through to the Link's normal navigation.
  const onPortalClick = (e: React.MouseEvent<HTMLAnchorElement>, id: CommercialId) => {
    if (reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    preloadModule(id)
    const r = e.currentTarget.getBoundingClientRect()
    openPortal({ id, src: portalImg[id], rect: { top: r.top, left: r.left, width: r.width, height: r.height } })
  }

  return (
    <section
      id="paths"
      aria-labelledby="paths-title"
      className="relative flex h-full w-full flex-col overflow-hidden bg-ink"
    >
      <div
        className="stage z-20 text-center"
        style={{ paddingTop: 'var(--deck-pad-top)' }}
      >
        <span className="eyebrow">Act</span>
        <div id="paths-title" tabIndex={-1} className="mt-3 outline-none">
          <SplitText as="h2" text="Choose your path." className="mx-auto font-display text-[var(--t-h2)]" />
        </div>
        <p className="mx-auto mt-3 max-w-lg text-[var(--t-lead)] text-muted">
          Three ways to own a place in the world&apos;s most-visited destination.
        </p>
        <PressRow className="mt-6" />
      </div>

      <div className="mt-8 flex min-h-0 flex-1 flex-col md:flex-row">
        {property.paths.map((p) => {
          const dim = hover && hover !== p.id
          return (
            <Link
              key={p.id}
              to={moduleHref(p.id)}
              onClick={(e) => onPortalClick(e, p.id)}
              className={cx(
                'group relative flex flex-1 items-end overflow-hidden border-line transition-all duration-700 ease-[var(--e-luxe)] md:border-l',
                'min-h-0',
              )}
              style={{ flexGrow: hover === p.id ? 1.6 : dim ? 0.7 : 1 }}
              onMouseEnter={() => {
                setHover(p.id)
                preloadModule(p.id)
              }}
              onMouseLeave={() => setHover(null)}
            >
              <StockImage
                src={portalImg[p.id]}
                alt=""
                className="opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: 'radial-gradient(120% 80% at 50% 100%, rgba(201,168,106,0.22), transparent)' }}
              />
              <div className="relative z-10 p-10">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-gold">
                  {p.id === 'sponsorship' ? 'Live module' : 'Module ready'}
                </span>
                <h3 className="mt-3 font-display text-[var(--t-h2)] leading-none">{p.title}</h3>
                <p
                  className={cx(
                    'mt-4 max-w-xs text-muted transition-all duration-500',
                    hover === p.id ? 'max-h-24 opacity-100' : 'max-h-0 overflow-hidden opacity-0 md:max-h-24 md:opacity-100',
                  )}
                >
                  {p.promise}
                </p>
                <motion.span className="mt-6 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-text">
                  Enter
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </motion.span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
