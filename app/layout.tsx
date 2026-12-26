import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { I18nProvider } from '@/components/providers/I18nProvider'
import { MusicProvider } from '@/components/providers/MusicProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { THEME_STORAGE_KEY } from '@/lib/theme'
import './globals.css'

export const metadata: Metadata = {
  title: 'Koeuk Dev - Software Developer Portfolio',
  description: 'Portfolio of Koeuk KOS, a software developer in Phnom Penh building with Laravel, Vue and React.',
  icons: { icon: { url: '/images/koeuk-icon.jpg', type: 'image/jpeg' } },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

// Before first paint: enables scroll reveals when supported
// and applies the saved theme so dark-mode visitors never see a light flash.
const themeScript = `if('IntersectionObserver' in window)document.documentElement.classList.add('scroll-reveal');try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='dark')document.documentElement.classList.add('dark')}catch(e){}`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Sans:wght@500;600;700&family=Noto+Sans+Khmer:wght@400;500;700&display=swap"
        />
      </head>
      <body>
        <div className="page-grid" aria-hidden="true" />
        <ThemeProvider>
          <I18nProvider>
            <MusicProvider>
              <AppShell>{children}</AppShell>
            </MusicProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
