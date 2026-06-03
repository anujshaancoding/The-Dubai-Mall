/**
 * TrustStrip — a slim row of record-holder / authority badges. Early, factual
 * proof (social proof + authority) placed high in the deck.
 */
import { Fragment } from 'react'
import { property } from '@/content/property'
import { cx } from '@/lib/utils'

export function TrustStrip({ className }: { className?: string }) {
  return (
    <div className={cx('flex flex-wrap items-center gap-x-5 gap-y-2', className)}>
      {property.proof.badges.map((b, i) => (
        <Fragment key={b}>
          {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-gold/60 sm:block" />}
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-text/75">{b}</span>
        </Fragment>
      ))}
    </div>
  )
}
