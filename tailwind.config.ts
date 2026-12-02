import type { Config } from 'tailwindcss'

/**
 * Premium UI design system with modern layered elevation,
 * frosted glass surfaces, and refined typography.
 */
export default {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--background)',
        bw: 'var(--secondary-background)',
        fg: 'var(--foreground)',
        muted: 'var(--muted)',
        main: 'var(--main)',
        'main-fg': 'var(--main-foreground)',
        'main-glow': 'var(--main-glow)',
        border: 'var(--border)',
        ring: 'var(--ring)',
        overlay: 'var(--overlay)',
      },
      borderRadius: {
        base: '14px',
        card: '20px',
        pill: '9999px',
      },
      boxShadow: {
        shadow: 'var(--shadow)',
        'shadow-sm': 'var(--shadow-sm)',
        'shadow-lg': 'var(--shadow-lg)',
        'shadow-glow': 'var(--shadow-glow)',
      },
      fontWeight: {
        base: '400',
        heading: '600',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Montserrat', '"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '980px',
        wide: '1280px',
      },
      screens: {
        w450: { max: '450px' },
      },
    },
  },
  plugins: [],
} satisfies Config
