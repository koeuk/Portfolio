'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, CodeXml, Menu, Moon, Sun, X } from 'lucide-react'
import { MusicControls, MusicMenuRow, MusicSliders } from '@/components/layout/MusicControls'
import { useI18n } from '@/components/providers/I18nProvider'
import { useMusic } from '@/components/providers/MusicProvider'
import { useTheme } from '@/components/providers/ThemeProvider'
import { Transition } from '@/components/ui/Transition'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', section: 'home', label: 'nav.home' },
  { href: '/#personal-projects', section: 'personal-projects', label: 'nav.personalProjects' },
  { href: '/#skills', section: 'skills', label: 'nav.skills' },
  { href: '/#work-experience', section: 'work-experience', label: 'nav.workExperience' },
  { href: '/#about', section: 'about', label: 'nav.about' },
]

const sectionIds = [...navLinks.map(link => link.section), 'contact']

/** Which home-page section is under the top bar, for the active link. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!enabled) return

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 100) {
        setActive('contact')
        return
      }
      for (let index = sectionIds.length - 1; index > 0; index--) {
        const section = sectionIds[index]
        const element = document.getElementById(section)
        if (element && element.getBoundingClientRect().top <= 150) {
          setActive(section)
          return
        }
      }
      setActive('home')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])

  return active
}

const controlClass =
  'flex h-10 min-w-10 items-center justify-center rounded-full bg-bw px-2 font-mono text-xs font-semibold transition-colors hover:bg-tint hover:text-accent'

export function Navbar() {
  const pathname = usePathname()
  const { t, currentLang, setLanguage, languages } = useI18n()
  const { isDark, toggleTheme } = useTheme()
  const { currentTrack } = useMusic()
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
        'sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-md transition-shadow duration-200 sm:h-[var(--desktop-header-height)]',
        scrolled && 'shadow-brutal-sm',
      )}
    >
      <nav className="mx-auto flex h-[68px] w-full max-w-wide items-center justify-between gap-2 px-5 sm:h-full sm:gap-3 sm:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label={t('nav.home')}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bw text-fg">
            <CodeXml className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-lg font-bold tracking-tight sm:text-xl [@media(max-width:339px)]:hidden [@media(max-width:374px)]:text-base">
            koeuk<span className="text-muted">.dev</span>
          </span>
        </Link>

        {/* Desktop: navigation links */}
        <ul className="hidden items-center gap-2 lg:flex">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.section) ? 'true' : undefined}
                className={cn(
                  'block rounded-pill px-3.5 py-1.5 text-sm font-semibold transition-colors duration-150',
                  isActive(link.section)
                    ? 'bg-soft text-fg'
                    : 'text-muted hover:bg-soft hover:text-fg',
                )}
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Controls & mobile menu toggle */}
        <div className="flex items-center gap-1 sm:gap-2">
          <MusicControls playOnlyOnPhones className="border-0 p-0.5" />
          <button
            type="button"
            onClick={() => setLanguage(nextLanguage.code)}
            className={controlClass}
            aria-label={`${t('common.language')}: ${nextLanguage.name}`}
          >
            {nextLanguage.code.toUpperCase()}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={t('common.theme')} aria-pressed={isDark} className={cn(controlClass, 'w-10')}>
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>
          <button
            type="button"
            className={cn(controlClass, 'w-10 border border-line lg:hidden')}
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('common.close') : t('common.menu')}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link
            href="#contact"
            aria-current={isActive('contact') ? 'true' : undefined}
            className={cn(
              'hidden h-10 items-center gap-2 rounded-full bg-bw px-3.5 text-sm font-semibold transition-colors hover:bg-tint hover:text-accent lg:inline-flex',
              isActive('contact') && 'bg-soft',
            )}
          >
            {t('nav.contact')}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </nav>

      {/* Desktop: position and volume, below the buttons once a song is chosen */}
      <Transition name="drop" show={Boolean(currentTrack?.audio)}>
        <div className="pointer-events-none absolute inset-x-0 top-full hidden lg:block">
          <div className="mx-auto flex max-w-wide justify-end px-8 pt-2">
            <MusicSliders className="pointer-events-auto h-10 w-80 rounded-full border border-line bg-bw px-4 shadow-brutal-sm" />
          </div>
        </div>
      </Transition>

      <Transition name="drop" show={menuOpen}>
        <div id="mobile-menu" className="absolute inset-x-0 top-full px-5 pt-2 sm:px-8 lg:hidden">
          <ul className="bento-tile mx-auto flex max-w-wide flex-col gap-1 p-2">
            <li className="border-b border-line pb-1">
              <MusicMenuRow />
            </li>
            {navLinks.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center rounded-full px-4 py-2.5 text-base font-semibold',
                    isActive(link.section) ? 'bg-tint text-accent' : 'text-muted hover:bg-soft hover:text-fg',
                  )}
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                aria-current={isActive('contact') ? 'true' : undefined}
                className={cn(
                  'flex items-center gap-2 rounded-full px-4 py-2.5 text-base font-semibold text-accent hover:bg-soft',
                  isActive('contact') && 'bg-soft',
                )}
              >
                {t('nav.contact')}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </Transition>
    </header>
  )
}
