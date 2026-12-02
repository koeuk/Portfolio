'use client'

import { useEffect, useState } from 'react'
import { Clock, FileText, MapPin } from 'lucide-react'
import { CvViewer } from '@/components/home/CvViewer'
import { ViewCount } from '@/components/home/ViewCount'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Transition } from '@/components/ui/Transition'
import { useData } from '@/lib/data'

// Shown one at a time in the orange role box
const roleKeys = ['hero.roles.mobile', 'hero.roles.webDesign', 'hero.roles.frontend', 'hero.roles.backend', 'hero.roles.fullstack']

const dateLocales = { en: 'en-US', km: 'km-KH', zh: 'zh-CN' } as const

/**
 * Live date and time in Phnom Penh, ticking every second. Empty until mounted
 * so the static HTML never disagrees with the visitor's clock.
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
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <p className="mt-2 flex items-center gap-1.5 text-sm tabular-nums">
      <Clock className="h-4 w-4" aria-hidden />
      {now ? <time dateTime={now.toISOString()}>{formatted}</time> : ' '}
    </p>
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

  return (
    <section id="home" className="reveal relative mb-20">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-full max-w-4xl -translate-x-1/2 overflow-hidden blur-3xl opacity-25 dark:opacity-20" aria-hidden="true">
        <div className="h-full w-full bg-gradient-to-tr from-main via-indigo-500 to-transparent" />
      </div>

      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-heading text-4xl sm:text-6xl tracking-tight">{personalInfo.name}</h1>
          <p className="mt-2 text-xl sm:text-2xl font-medium text-main">{t('hero.role')}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4" aria-hidden />
              {t('hero.location')}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-heading text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t('hero.available')}
            </span>
          </div>
          <LocalTime />
        </div>

        <img
          src={personalInfo.image}
          alt={personalInfo.name}
          className="aspect-square w-full max-w-xs flex-shrink-0 self-center rounded-3xl object-cover ring-2 ring-border/80 shadow-2xl transition-all duration-500 hover:ring-main/50 sm:h-44 sm:w-44 sm:self-auto md:h-56 md:w-56"
        />
      </div>

      <p className="mt-8 text-base leading-relaxed sm:text-lg text-fg/90">{t('hero.blurb')}</p>

      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-gradient-to-r from-main/10 via-bw to-main/5 p-4 sm:p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-main/40">
        <span className="whitespace-nowrap text-xs font-heading uppercase tracking-widest text-main">{t('hero.rolesEyebrow')}</span>
        <span className="relative overflow-hidden text-right font-heading sm:text-lg" aria-live="polite">
          <Transition name="fade">
            <span key={roleIndex} className="block text-fg font-heading">
              {t(roleKeys[roleIndex])}
            </span>
          </Transition>
        </span>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button variant="main" onClick={() => setCvOpen(true)}>
          <FileText className="h-4 w-4" />
          {t('hero.viewCv')}
        </Button>
        <ViewCount />
      </div>

      <SocialLinks className="mt-12" />

      <CvViewer open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
