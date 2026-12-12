import type { Config } from 'tailwindcss'

/** A CSS-variable colour that still supports opacity modifiers (`text-fg/70`). */
const token = (name: string) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`

/** Shared colour, type and spacing tokens for the portfolio. */
export default {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        bg: token('--background'),
        bw: token('--secondary-background'),
        soft: token('--soft'),
        fg: token('--foreground'),
        muted: token('--muted'),
        main: token('--main'),
        'main-fg': token('--main-foreground'),
        accent: token('--accent'),
        tint: token('--tint'),
        line: token('--line'),
        border: token('--border'),
        ring: token('--ring'),
        overlay: token('--overlay'),
        success: token('--success'),
      },
      borderRadius: {
        base: '12px',
        card: 'var(--radius-card)',
        pill: '9999px',
      },
      borderWidth: {
        DEFAULT: '1px',
      },
      boxShadow: {
        'brutal-sm': 'var(--shadow-sm)',
        brutal: 'var(--shadow)',
        'brutal-lg': 'var(--shadow-lg)',
      },
      fontWeight: {
        base: '400',
        heading: '600',
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Sans"', '"DM Sans"', '"Noto Sans Khmer"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Noto Sans Khmer"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '820px',
        wide: '1248px',
      },
      screens: {
        w450: { max: '450px' },
      },
    },
  },
  plugins: [],
} satisfies Config
