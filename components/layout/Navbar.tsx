'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { useTheme } from '@/components/providers/ThemeProvider'
import { Transition } from '@/components/ui/Transition'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', section: 'home', label: 'nav.home' },
  { href: '/#skills', section: 'skills', label: 'nav.skills' },
  { href: '/#personal-projects', section: 'personal-projects', label: 'nav.personalProjects' },
  { href: '/#work-experience', section: 'work-experience', label: 'nav.workExperience' },
  { href: '/#about', section: 'about', label: 'nav.about' },
]

/** Which home-page section is under the top bar, for the active link. */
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

/** Square bordered control used for language, theme and menu. */
const controlClass =
  'flex h-10 min-w-10 items-center justify-center rounded-base border-2 border-border/15 bg-bw px-2 font-mono text-xs font-semibold transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-main hover:text-main-fg hover:shadow-brutal-sm active:translate-x-0 active:translate-y-0 active:shadow-none'

export function Navbar() {
  const pathname = usePathname()
  const { t, currentLang, setLanguage, languages } = useI18n()
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome)

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (section: string) => isHome && activeSection === section

  // Two languages are enabled, so the switch is a single toggle showing the next one.
  const nextLanguage = languages[(languages.findIndex(language => language.code === currentLang) + 1) % languages.length]

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b-2 border-border bg-bg dark:border-b transition-shadow duration-200',
        scrolled && 'shadow-[0_4px_0_0_var(--shadow-color)]',
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-wide items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5" aria-label={t('nav.home')}>
          <img
            src="/images/koeuk-avatar.jpg"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-base border-2 border-border bg-main object-cover shadow-brutal-sm transition-transform duration-150 group-hover:-rotate-6"
          />
          <span className="font-display text-lg font-bold tracking-tight">
            koeuk<span className="text-muted">.dev</span>
          </span>
        </Link>

        {/* Desktop: navigation links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.section) ? 'true' : undefined}
                className={cn(
                  'relative rounded-base border-2 px-3 py-1.5 text-sm font-medium transition-colors duration-150',
                  isActive(link.section)
                    ? 'border-border/15 bg-main text-main-fg'
                    : 'border-transparent text-fg/75 hover:border-border/15 hover:text-fg',
                )}
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Controls & mobile menu toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage(nextLanguage.code)}
            className={controlClass}
            aria-label={`${t('common.language')}: ${nextLanguage.name}`}
          >
            {nextLanguage.code.toUpperCase()}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={t('common.theme')} className={cn(controlClass, 'w-10')}>
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <button
            type="button"
            className={cn(controlClass, 'w-10 md:hidden')}
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('common.close') : t('common.menu')}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <Transition name="drop" show={menuOpen}>
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b-2 border-border bg-bg dark:border-b md:hidden">
          <ul className="mx-auto flex max-w-wide flex-col px-5 py-3 sm:px-8">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-4 border-b-2 border-border/15 py-3.5 font-display text-xl font-bold last:border-0',
                    isActive(link.section) ? 'text-fg' : 'text-fg/70 hover:text-fg',
                  )}
                >
                  <span className="font-mono text-xs font-medium text-muted">0{index + 1}</span>
                  <span className={cn(isActive(link.section) && 'mark')}>{t(link.label)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Transition>
    </header>
  )
}
