/**
 * BrandLogo — monochrome, single-colour (currentColor) renderings of the Fashion
 * Avenue maison marks, for the tenant-mix showcase on the Luxury section.
 *
 * Iconic monograms (Chanel's interlocking C's, the LV cipher) are drawn as SVG;
 * the remaining houses use their logotype wordmark, set in the deck's display or
 * sans face with tuned tracking to evoke the real mark. Everything inherits
 * `currentColor`, so the parent controls colour + hover.
 *
 * NOTE: these are stylised reproductions for a non-commercial prototype. All
 * brand names and marks are trademarks of their respective owners (see the
 * Luxury section's footnote + the data disclaimer).
 */
import type { CSSProperties } from 'react'

function Word({ text, sans, tracking = '0.2em', size = '1em' }: { text: string; sans?: boolean; tracking?: string; size?: string }) {
  const style: CSSProperties = { letterSpacing: tracking, fontSize: size, fontWeight: 500 }
  return (
    <span className={sans ? 'font-sans' : 'font-display'} style={style}>
      {text}
    </span>
  )
}

/** Chanel — two interlocking C's (left opens right, right opens left). */
function ChanelMark() {
  return (
    <svg viewBox="0 0 44 30" className="h-[1.6em] w-auto" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M25.5 9.5 A11 11 0 1 0 25.5 20.5" />
      <path d="M18.5 9.5 A11 11 0 1 1 18.5 20.5" />
    </svg>
  )
}

/** Louis Vuitton — the overlapping L–V cipher. */
function LVMark() {
  return (
    <svg viewBox="0 0 38 28" className="h-[1.5em] w-auto" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <path d="M7 4 V23 H19" />
      <path d="M12 4 L19 23 L26 4" />
    </svg>
  )
}

type Entry = { kind: 'word'; text: string; sans?: boolean; tracking?: string; size?: string } | { kind: 'mark'; mark: 'chanel' | 'lv'; caption: string; sans?: boolean }

// Keyed by the exact brand string in content (luxury.brands).
const BRANDS: Record<string, Entry> = {
  Chanel: { kind: 'mark', mark: 'chanel', caption: 'CHANEL', sans: true },
  'Louis Vuitton': { kind: 'mark', mark: 'lv', caption: 'LOUIS VUITTON' },
  Dior: { kind: 'word', text: 'DIOR', tracking: '0.34em' },
  Gucci: { kind: 'word', text: 'GUCCI', tracking: '0.3em' },
  Cartier: { kind: 'word', text: 'Cartier', tracking: '0.14em' },
  Hermès: { kind: 'word', text: 'HERMÈS', tracking: '0.26em' },
  Bvlgari: { kind: 'word', text: 'BVLGARI', tracking: '0.3em' },
  'Saint Laurent': { kind: 'word', text: 'SAINT LAURENT', sans: true, tracking: '0.2em', size: '0.82em' },
  Versace: { kind: 'word', text: 'VERSACE', tracking: '0.3em' },
  'Tiffany & Co.': { kind: 'word', text: 'TIFFANY & CO.', tracking: '0.16em', size: '0.84em' },
}

export function BrandLogo({ brand }: { brand: string }) {
  const e = BRANDS[brand]
  if (!e) return <Word text={brand} />
  if (e.kind === 'mark') {
    return (
      <span className="inline-flex flex-col items-center gap-1.5" aria-label={brand}>
        {e.mark === 'chanel' ? <ChanelMark /> : <LVMark />}
        <span className={e.sans ? 'font-sans' : 'font-display'} style={{ letterSpacing: '0.3em', fontSize: '0.6em', fontWeight: 500 }}>
          {e.caption}
        </span>
      </span>
    )
  }
  return <Word text={e.text} sans={e.sans} tracking={e.tracking} size={e.size} />
}
