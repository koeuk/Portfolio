'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ArrowUpRight, BookOpen, PenLine } from 'lucide-react'
import { Blog } from '@/components/about/Blog'
import { GitHub } from '@/components/about/GitHub'
import { ReadMore, ReadMoreList } from '@/components/about/ReadMore'
import { useI18n } from '@/components/providers/I18nProvider'
import { PageHeader } from '@/components/ui/PageHeader'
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

  return (
    <>
      <PageHeader
        backHref="/#about"
        backLabel={t('nav.about')}
        title={personalInfo.name}
        subtitle={t('hero.role')}
        media={
          <div className="portrait-tile relative min-h-60 overflow-hidden rounded-card">
            <img
              src="/images/koeuk-profile.png"
              alt={personalInfo.name}
              className="absolute inset-0 h-full w-full object-contain object-bottom"
            />
          </div>
        }
      />

      <div className="bento-grid mb-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="bento-tile p-6 sm:p-8">
          <h2 className="t-h3">{t('nav.about')}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{personalInfo.bio}</p>
        </section>

        <section className="bento-tile bg-tint p-6 sm:p-8">
          <h2 className="t-h3">{t('footer.ctaEyebrow')}</h2>
          <div className="mt-4 grid gap-2 min-[430px]:grid-cols-2">
            {socials.map(social => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-base border border-line bg-bw px-3 py-2 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                  {social.ariaLabel}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-accent" aria-hidden />
              </a>
            ))}
          </div>
        </section>
      </div>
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
    <div
      role="tablist"
      aria-label={t('nav.myInfo')}
      className="bento-tile mb-8 flex gap-1 overflow-x-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
            'flex flex-1 flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-base px-4 py-3 text-sm font-semibold transition-colors',
            active === tab.key ? 'bg-tint text-accent' : 'text-muted hover:bg-soft hover:text-fg',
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
