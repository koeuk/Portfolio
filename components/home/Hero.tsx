'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDownRight, FileText } from 'lucide-react'
import { CvViewer } from '@/components/home/CvViewer'
import { ViewCount } from '@/components/home/ViewCount'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { SpringText } from '@/components/ui/SpringText'
import { Transition } from '@/components/ui/Transition'
import { useData } from '@/lib/data'

// Shown one at a time in the info panel
const roleKeys = ['hero.roles.mobile', 'hero.roles.webDesign', 'hero.roles.frontend', 'hero.roles.backend', 'hero.roles.fullstack']

const dateLocales = { en: 'en-US', km: 'km-KH', zh: 'zh-CN' } as const

/**
 * Live time in Phnom Penh, ticking every second. Empty until mounted so the
 * static HTML never disagrees with the visitor's clock.
 */
function LocalTime() {
  const { currentLang } = useI18n()
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatted = now?.toLocaleString(dateLocales[currentLang], {
    timeZone: 'Asia/Phnom_Penh',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  })

  return now ? <time dateTime={now.toISOString()}>{formatted}</time> : <span>&nbsp;</span>
}

/** One label / value row of the hero info panel. */
function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <dt className="t-label">{label}</dt>
      <dd className="min-w-0 truncate text-right text-sm font-semibold tabular-nums">{children}</dd>
    </div>
  )
}

export function Hero() {
  const { personalInfo } = useData()
  const { t } = useI18n()
  const [roleIndex, setRoleIndex] = useState(0)
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex(index => (index + 1) % roleKeys.length), 2600)
    return () => clearInterval(timer)
  }, [])

  const [firstName, ...restOfName] = personalInfo.name.split(' ')

  return (
    <section id="home" className="reveal mb-16 sm:mb-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end lg:gap-16">
        {/* Intro */}
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-base border-2 border-border bg-bw px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider shadow-brutal-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            {t('hero.available')}
          </span>

          <p className="t-label mt-10">{t('hero.greeting')}</p>
          <h1 className="t-display mt-3">
            <SpringText text={firstName} delay={150} />{' '}
            <span className="mark mark-sweep">
              <SpringText text={restOfName.join(' ')} delay={150 + firstName.length * 45} />
            </span>
          </h1>
          <p className="mt-6 font-display text-xl font-semibold leading-snug sm:text-2xl">
            <SpringText key={t('hero.role')} text={t('hero.role')} by="word" delay={650} />
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t('hero.blurb')}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="main" onClick={() => setCvOpen(true)}>
              <FileText className="h-4 w-4" aria-hidden />
              {t('hero.viewCv')}
            </Button>
            <Button href="/#personal-projects">
              {t('hero.cta')}
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <SocialLinks />
            <ViewCount />
          </div>
        </div>

        {/* Photo + info panel */}
        <aside className="neo mx-auto w-full max-w-sm overflow-hidden shadow-brutal-lg lg:max-w-none">
          <div className="relative border-b-2 border-border/10 bg-main">
            <img src={personalInfo.image} alt={personalInfo.name} className="aspect-square w-full object-cover sm:aspect-[4/5]" />
            <span className="absolute left-3 top-3 rounded-base border-2 border-border bg-bw px-2 py-0.5 font-mono text-[11px] font-semibold uppercase">
              {personalInfo.role}
            </span>
          </div>
          <dl className="divide-y-2 divide-border/15">
            <div className="flex items-center justify-between gap-4 bg-fg px-4 py-3 text-bg">
              <dt className="font-mono text-xs font-medium uppercase tracking-[0.14em] opacity-70">{t('hero.rolesEyebrow')}</dt>
              <dd className="min-w-0 overflow-hidden text-right text-sm font-semibold" aria-live="polite">
                <Transition name="role-swap">
                  <span key={roleIndex} className="block truncate">
                    {t(roleKeys[roleIndex])}
                  </span>
                </Transition>
              </dd>
            </div>
            <InfoRow label={t('hero.basedIn')}>{t('hero.location')}</InfoRow>
            <InfoRow label={t('hero.localTime')}>
              <LocalTime />
            </InfoRow>
          </dl>
        </aside>
      </div>

      <CvViewer open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
