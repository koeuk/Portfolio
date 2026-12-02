'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { useTheme } from '@/components/providers/ThemeProvider'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', section: 'home', label: 'nav.home' },
  { href: '/#skills', section: 'skills', label: 'nav.skills' },
  { href: '/#personal-projects', section: 'personal-projects', label: 'nav.personalProjects' },
  { href: '/#work-experience', section: 'work-experience', label: 'nav.workExperience' },
  { href: '/#about', section: 'about', label: 'nav.about' },
]

/** Which home-page section is under the navbar, for the active pill. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!enabled) return

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 100) {
        setActive('about')
        return
      }
      const position = window.scrollY + 150
      for (let index = navLinks.length - 1; index > 0; index--) {
        const element = document.getElementById(navLinks[index].section)
        if (element && element.offsetTop <= position) {
          setActive(navLinks[index].section)
          return
        }
      }
      setActive('home')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [enabled])

  return active
}

export function Navbar() {
  const pathname = usePathname()
  const { t, currentLang, setLanguage, languages } = useI18n()
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome)

  useEffect(() => setMenuOpen(false), [pathname])

  const isActive = (section: string) => isHome && activeSection === section

  // Two languages are enabled, so the switch is a single toggle showing the next one.
  const nextLanguage = languages[(languages.findIndex(language => language.code === currentLang) + 1) % languages.length]

  const linkClass = (section: string) =>
    cn(
      'rounded-full px-3.5 py-1 text-sm transition-all duration-200',
      isActive(section) ? 'bg-main text-white shadow-sm shadow-main/25 font-heading' : 'text-fg/80 hover:text-fg hover:bg-main/10',
    )

  const controls = (
    <>
      <button
        type="button"
        onClick={() => setLanguage(nextLanguage.code)}
        className="rounded-full border border-border/60 bg-bw/60 px-2.5 py-1 text-xs font-heading tracking-wide transition-all hover:border-main/50 hover:bg-main/10 hover:text-main"
        aria-label={`${t('common.language')}: ${nextLanguage.name}`}
      >
        {nextLanguage.code.toUpperCase()}
      </button>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t('common.theme')}
        className="rounded-full border border-border/60 bg-bw/60 p-1.5 transition-all hover:border-main/50 hover:bg-main/10 hover:text-main"
      >
        {isDark ? <Sun className="h-4 w-4 sm:h-5 sm:w-5" /> : <Moon className="h-4 w-4 sm:h-5 sm:w-5" />}
      </button>
    </>
  )

  return (
    <div className="fixed left-0 top-5 z-50 w-full px-5">
      <nav className="mx-auto flex w-full max-w-wide items-center justify-between rounded-full border border-border/60 bg-bw/85 backdrop-blur-xl px-5 sm:px-6 py-2.5 text-sm font-base text-fg shadow-lg shadow-black/5 dark:shadow-black/25">
        {/* Brand */}
        <Link href="/" className="font-heading text-lg tracking-tight bg-gradient-to-r from-fg via-fg to-main bg-clip-text text-transparent hover:opacity-90 transition-opacity">
          Koeuk
        </Link>

        {/* Desktop: navigation links */}
        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className={linkClass(link.section)}>
              {t(link.label)}
            </Link>
          ))}
        </div>

        {/* Controls & Mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {controls}
          <button
            type="button"
            className="rounded-full border border-border/60 bg-bw/60 p-1.5 transition-all hover:border-main/50 md:hidden"
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t('common.close') : t('common.menu')}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mx-auto mt-3 flex max-w-wide flex-col gap-1.5 rounded-2xl border border-border/70 bg-bw/95 backdrop-blur-2xl p-4 text-fg shadow-xl md:hidden">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                'rounded-xl px-3.5 py-2 text-sm transition-all duration-200',
                isActive(link.section) ? 'bg-main text-white font-heading shadow-sm' : 'text-fg/80 hover:bg-main/10 hover:text-fg',
              )}
            >
              {t(link.label)}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
