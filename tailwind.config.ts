import type { Config } from 'tailwindcss'

/** A CSS-variable colour that still supports opacity modifiers (`text-fg/70`). */
const token = (name: string) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`

/**
 * Neo-Brutalism × Modern Minimalism design system.
 *
 * Flat surfaces, 2px ink borders and hard offset shadows on a warm paper
 * background, with a single signal accent (`main`). Type sizes live in
 * globals.css as `t-display / t-h1 / t-h2 / t-h3 / t-lead / t-label`.
 */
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
        'main-glow': token('--main-glow'),
        border: token('--border'),
        ring: token('--ring'),
        overlay: token('--overlay'),
        success: token('--success'),
      },
      borderRadius: {
        base: '6px',
        card: '10px',
        pill: '9999px',
      },
      borderWidth: {
        DEFAULT: '2px',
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
        sans: ['Inter', '"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', '"Noto Sans Khmer"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '820px',
        wide: '1200px',
      },
      screens: {
        w450: { max: '450px' },
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
