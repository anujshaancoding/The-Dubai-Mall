/**
 * 09 · VISITOR VOICES — social proof at scale. 105M visits a year produce a
 * verdict; this beat turns that verdict into credibility right before the CTA
 * fork. Aggregate score + platform breakdown, then a wall of visitor reviews.
 *
 * Reviews are ILLUSTRATIVE placeholders (see dataDisclaimer) — structure first,
 * verified quotes/ratings before any external use.
 */
import { motion } from 'framer-motion'
import { Section } from '@/components/layout/Section'
import { SectionHead } from '@/components/layout/SectionHead'
import { StockImage } from '@/components/media/StockImage'
import { Reveal } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import { property } from '@/content/property'
import { motion as tokens } from '@/design/tokens'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { STOCK } from '@/lib/placeholder'
import { cx } from '@/lib/utils'

/** Five stars with a gold fill clipped to `value/5`. Animates the fill on view. */
function Stars({ value, className, animate = false }: { value: number; className?: string; animate?: boolean }) {
  const pct = `${(Math.max(0, Math.min(5, value)) / 5) * 100}%`
  return (
    <span
      className={cx('relative inline-block select-none whitespace-nowrap leading-none tracking-[0.12em]', className)}
      aria-label={`${value} out of 5 stars`}
      role="img"
    >
      <span className="text-line/50">★★★★★</span>
      {animate ? (
        <motion.span
          className="absolute inset-0 overflow-hidden text-gold"
          initial={{ width: 0 }}
          animate={{ width: pct }}
          transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: 0.3 }}
        >
          ★★★★★
        </motion.span>
      ) : (
        <span className="absolute inset-0 overflow-hidden text-gold" style={{ width: pct }}>
          ★★★★★
        </span>
      )}
    </span>
  )
}

export default function Reviews() {
  const { reviews } = property
  const { overall } = reviews
  const reduced = useReducedMotion()

  return (
    <Section id="reviews" backdrop={<StockImage src={STOCK.audience} eager />} scrim="full">
      <SectionHead id="reviews" eyebrow="Visitor Voices" title={reviews.headline} lede={reviews.lede} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        {/* aggregate score — a full-height ratings summary panel */}
        <Reveal className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-line bg-ink/70 p-7 backdrop-blur-md">
            <div className="flex items-end gap-4">
              <span className="font-display font-medium leading-none text-text" style={{ fontSize: 'clamp(3rem,7vw,5.5rem)' }}>
                <Counter value={overall.rating} display={overall.rating.toFixed(1)} />
              </span>
              <div className="pb-2">
                <Stars value={overall.rating} animate className="text-2xl" />
                <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                  {overall.count}
                </p>
              </div>
            </div>

            {/* rating distribution — what fills the panel and reads as a real summary */}
            {overall.distribution && (
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                  <span>Rating breakdown</span>
                  <span>% of reviews</span>
                </div>
                <div className="space-y-2.5">
                  {overall.distribution.map((d, i) => (
                    <div key={d.stars} className="flex items-center gap-3">
                      <span className="flex w-7 shrink-0 items-center gap-0.5 font-mono text-[0.72rem] text-text/75 tabular-nums">
                        {d.stars}
                        <span className="text-[0.62rem] text-gold">★</span>
                      </span>
                      <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                        <motion.span
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{ background: 'linear-gradient(90deg, rgb(201,168,106), rgb(231,206,154))' }}
                          initial={{ width: reduced ? `${d.pct}%` : 0 }}
                          animate={{ width: `${d.pct}%` }}
                          transition={{ duration: tokens.duration.slow, ease: tokens.ease.luxe, delay: 0.3 + i * 0.08 }}
                        />
                      </span>
                      <span className="w-8 shrink-0 text-right font-mono text-[0.62rem] tabular-nums text-muted">{d.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* platform breakdown — anchored to the panel's base */}
            <div className="mt-auto grid gap-px overflow-hidden rounded-xl border border-line bg-line">
              <span className="bg-base/80 px-4 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                Verified across
              </span>
              {overall.sources.map((s) => (
                <div key={s.name} className="flex items-center justify-between bg-base/80 px-4 py-3">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-text/80">{s.name}</span>
                  <span className="flex items-center gap-2.5">
                    <Stars value={s.rating} className="text-sm" />
                    <span className="font-mono text-[0.72rem] text-gold">{s.rating.toFixed(1)}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* review wall */}
        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.items.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.05} className="h-full">
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink/55 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-gold/30 hover:bg-ink/70">
                <span aria-hidden className="pointer-events-none absolute -top-4 right-3 select-none font-display text-7xl leading-none text-gold/10">”</span>
                <Stars value={r.rating} className="text-sm" />
                <blockquote className="relative mt-3 flex-1 text-sm leading-relaxed text-text/85">“{r.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-line/60 pt-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 font-mono text-[0.7rem] text-gold">
                    {r.author.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.8rem] text-text">{r.author}</span>
                    {r.origin && (
                      <span className="block truncate font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">
                        {r.origin}
                      </span>
                    )}
                  </span>
                  <span className="ml-auto shrink-0 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-gold/70">
                    {r.source}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
