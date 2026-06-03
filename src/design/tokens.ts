/**
 * Design tokens — the single source of truth for the visual + motion system.
 *
 * These values are mirrored as CSS custom properties in src/styles/theme.css.
 * Keep the two in sync: TS tokens drive JS-land (Framer Motion variants), CSS
 * vars drive style-land (Tailwind, components). Same numbers, two consumers.
 */

export const palette = {
  ink: '#08090A', // deepest background, the void
  base: '#0B0C0E', // primary canvas
  surface: '#121317', // raised panels
  line: 'rgba(245, 245, 244, 0.10)', // hairline dividers
  text: '#F5F5F4', // warm white
  muted: '#8B8C90', // secondary text
  gold: '#C9A86A', // champagne — luxury, the "yes"
  goldBright: '#E7CE9A',
  energy: '#4DA3FF', // electric blue — data, flow, movement
  energyDeep: '#1C4F8F',
  loss: '#FF5247', // opportunity cost, the "without you"
} as const

export const typography = {
  display: '"Fraunces", "Times New Roman", serif',
  sans: '"Inter", system-ui, -apple-system, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
  // Fluid type scale (clamp). min @ 360px → max @ 1600px viewport.
  scale: {
    eyebrow: 'clamp(0.7rem, 0.5vw + 0.6rem, 0.8rem)',
    body: 'clamp(1rem, 0.4vw + 0.9rem, 1.15rem)',
    lead: 'clamp(1.25rem, 1vw + 1rem, 1.75rem)',
    h3: 'clamp(1.6rem, 2vw + 1rem, 2.6rem)',
    h2: 'clamp(2.4rem, 4vw + 1rem, 5rem)',
    h1: 'clamp(3.2rem, 9vw + 0.5rem, 11rem)',
    mega: 'clamp(4rem, 16vw, 18rem)', // the cover word
  },
} as const

/**
 * Motion language. Durations in seconds. Three signature eases:
 * - luxe:  slow-out settle, everything that "arrives" uses this
 * - power: decisive in/out, for reveals that mean business
 * - glide: long, near-linear drift for ambient/parallax layers
 */
export const motion = {
  duration: {
    micro: 0.25,
    base: 0.6,
    slow: 1.1,
    cinematic: 1.8,
    epic: 3.2,
  },
  ease: {
    luxe: [0.16, 1, 0.3, 1] as const,
    power: [0.7, 0, 0.2, 1] as const,
    glide: [0.25, 0.1, 0.25, 1] as const,
  },
  stagger: {
    tight: 0.04,
    base: 0.08,
    loose: 0.14,
  },
} as const

export const z = {
  base: 0,
  media: 10,
  content: 20,
  nav: 60,
  menu: 70,
  topbar: 65,
  overlay: 100,
  intro: 120,
} as const

export const breakpoints = {
  tablet: 768,
  desktop: 1200,
  stage: 1600,
} as const

export const tokens = { palette, typography, motion, z, breakpoints }
export type Tokens = typeof tokens
