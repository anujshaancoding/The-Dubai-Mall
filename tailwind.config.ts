import type { Config } from 'tailwindcss'

/**
 * Tailwind is used ONLY for layout utilities + rapid spacing.
 * All brand decisions (color, type, motion) live in CSS variables in
 * src/styles/theme.css and src/design/tokens.ts so the design system has a
 * single source of truth. Tailwind reads those variables here.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        base: 'rgb(var(--c-base) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        // line is a fixed faint hairline; opacity modifiers on it are no-ops.
        line: 'rgb(var(--c-line) / 0.1)',
        text: 'rgb(var(--c-text) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        'gold-bright': 'rgb(var(--c-gold-bright) / <alpha-value>)',
        energy: 'rgb(var(--c-energy) / <alpha-value>)',
        loss: 'rgb(var(--c-loss) / <alpha-value>)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      maxWidth: {
        stage: '1600px',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
        power: 'cubic-bezier(0.7, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
