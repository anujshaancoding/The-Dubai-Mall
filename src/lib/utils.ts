import { clsx, type ClassValue } from 'clsx'

/** Tailwind-friendly className combiner. */
export const cx = (...inputs: ClassValue[]) => clsx(inputs)

/** Linear interpolate. */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Clamp n into [min, max]. */
export const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max)

/** Map n from [inMin,inMax] to [outMin,outMax]. */
export const mapRange = (n: number, inMin: number, inMax: number, outMin: number, outMax: number) =>
  outMin + ((n - inMin) * (outMax - outMin)) / (inMax - inMin || 1)

/** Format a big number as a compact label: 105_000_000 → "105M". */
export function compact(n: number, digits = 0): string {
  const units = [
    { v: 1e9, s: 'B' },
    { v: 1e6, s: 'M' },
    { v: 1e3, s: 'K' },
  ]
  for (const u of units) {
    if (Math.abs(n) >= u.v) return (n / u.v).toFixed(digits) + u.s
  }
  return String(n)
}
