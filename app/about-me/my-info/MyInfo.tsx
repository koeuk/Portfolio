'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ArrowUpRight, BookOpen, PenLine } from 'lucide-react'
import { Blog } from '@/components/about/Blog'
import { GitHub } from '@/components/about/GitHub'
import { ReadMore, ReadMoreList } from '@/components/about/ReadMore'
import { useI18n } from '@/components/providers/I18nProvider'
import { BackLink } from '@/components/ui/BackLink'
import { Section } from '@/components/ui/Section'
import { Transition } from '@/components/ui/Transition'
import { useData } from '@/lib/data'
import { cn } from '@/lib/utils'

const GITHUB_PATH =
  'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'

const tabs = [
  { key: 'rean', label: 'nav.readMore' },
  { key: 'blog', label: 'nav.blog' },
  { key: 'github', label: 'nav.github' },
] as const

type TabKey = (typeof tabs)[number]['key']

const isTabKey = (value: string | null): value is TabKey => tabs.some(tab => tab.key === value)

/** Profile header, bio and social links. */
export function MyInfo() {
  const { personalInfo, socials } = useData()
  const { t } = useI18n()

  const connect = [
    { label: 'GitHub', href: personalInfo.github },
    { label: 'LinkedIn', href: personalInfo.linkedin },
    { label: 'Telegram', href: personalInfo.telegram },
    { label: 'Facebook', href: personalInfo.facebook },
  ]

  return (
    <>
      <header className="reveal mb-14 border-b-2 border-border/10 pb-10 sm:mb-16">
        <div className="mb-10">
          <BackLink href="/">{t('nav.home')}</BackLink>
        </div>
        <div className="flex items-center justify-between gap-6 sm:gap-10">
          <div className="min-w-0">
            <p className="t-label">{t('nav.myInfo')}</p>
            <h1 className="t-h1 mt-4">{personalInfo.name}</h1>
            <p className="mt-3 text-lg text-muted sm:text-xl">{personalInfo.role}</p>
          </div>
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-card border-2 border-border bg-main" aria-hidden="true" />
            <img
              src={personalInfo.image}
              alt={personalInfo.name}
              className="relative h-[clamp(6rem,30vw,9rem)] w-[clamp(6rem,30vw,9rem)] rounded-card border-2 border-border object-cover sm:h-44 sm:w-44"
            />
          </div>
        </div>
      </header>

      <Section title={t('nav.about')} className="sm:mb-20">
        <p className="t-lead text-fg">{personalInfo.bio}</p>
      </Section>

      <Section title="Connect" className="sm:mb-20">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {connect.map(link => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="neo neo-press reveal-on-scroll group flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold"
            >
              <span className="flex items-center gap-2.5">
                <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0" fill="currentColor" aria-hidden="true">
                  <path d={socials.find(social => social.href === link.href)?.path} />
                </svg>
                {link.label}
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-fg" aria-hidden />
            </a>
          ))}
        </div>
      </Section>
    </>
  )
}

function TabIcon({ tab }: { tab: TabKey }) {
  if (tab === 'rean') return <BookOpen className="h-4 w-4" aria-hidden />
  if (tab === 'blog') return <PenLine className="h-4 w-4" aria-hidden />
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={GITHUB_PATH} />
    </svg>
  )
}

function TabList({ active, onSelect }: { active: TabKey; onSelect?: (tab: TabKey) => void }) {
  const { t } = useI18n()
  return (
    // One row that scrolls sideways on narrow screens; the padding keeps the button shadows from being clipped.
    <div
      role="tablist"
      aria-label={t('nav.myInfo')}
      className="mb-12 flex overflow-x-auto rounded-card border-2 border-border bg-bw shadow-brutal [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map(tab => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          id={`my-info-tab-${tab.key}`}
          aria-selected={active === tab.key}
          aria-controls="my-info-panel"
          onClick={() => onSelect?.(tab.key)}
          className={cn(
            'flex flex-1 flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap border-r-2 border-border/10 px-5 py-3.5 text-sm font-semibold transition-colors last:border-r-0',
            active === tab.key ? 'bg-main text-main-fg' : 'text-fg/70 hover:bg-soft hover:text-fg',
          )}
        >
          <TabIcon tab={tab.key} />
          {t(tab.label)}
        </button>
      ))}
    </div>
  )
}

/**
 * Read More / Blog / GitHub tabs. The open tab is the `?section=` query
 * (absent means Read More), replaced in the URL on switch like the Nuxt page.
 * Render inside <Suspense> — it reads the search params.
 */
export function MyInfoTabs() {
  const searchParams = useSearchParams()
  const router = useRouter()
  // Never null under the App Router; the fallbacks only satisfy the types.
  const pathname = usePathname() ?? '/about-me/my-info'
  const section = searchParams?.get('section') ?? null
  const activeTab: TabKey = isTabKey(section) ? section : 'rean'

  const selectTab = (tab: TabKey) => {
    const params = new URLSearchParams(searchParams?.toString())
    if (tab === 'rean') params.delete('section')
    else params.set('section', tab)
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  return (
    <section>
      <TabList active={activeTab} onSelect={selectTab} />
      <Transition name="fade">
        <div key={activeTab} role="tabpanel" id="my-info-panel" aria-labelledby={`my-info-tab-${activeTab}`}>
          {activeTab === 'rean' ? <ReadMore heading /> : activeTab === 'blog' ? <Blog /> : <GitHub />}
        </div>
      </Transition>
    </section>
  )
}

/** Static stand-in for MyInfoTabs until the query can be read: the default Read More tab. */
export function MyInfoTabsFallback() {
  return (
    <section>
      <TabList active="rean" />
      <div role="tabpanel" id="my-info-panel" aria-labelledby="my-info-tab-rean">
        <ReadMoreList heading />
      </div>
    </section>
  )
}
