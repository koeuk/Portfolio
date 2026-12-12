'use client'

import { useEffect, useState } from 'react'
import { ArrowDownRight, FileText, MapPin } from 'lucide-react'
import { CvViewer } from '@/components/home/CvViewer'
import { ViewCount } from '@/components/home/ViewCount'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Transition } from '@/components/ui/Transition'
import { useData } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'

const roleKeys = ['hero.roles.mobile', 'hero.roles.webDesign', 'hero.roles.frontend', 'hero.roles.backend', 'hero.roles.fullstack']
const stack = ['Laravel', 'Vue.js', 'TypeScript', 'React Native']
const dateLocales = { en: 'en-US', km: 'km-KH', zh: 'zh-CN' } as const

function LocalTime() {
  const { currentLang, t } = useI18n()
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const update = () => setNow(new Date())
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatted = now?.toLocaleTimeString(dateLocales[currentLang], {
    timeZone: 'Asia/Phnom_Penh',
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm text-muted">
      <span>{t('hero.localTime')}</span>
      {now && <time className="font-mono tabular-nums" dateTime={now.toISOString()}>{formatted}</time>}
    </div>
  )
}

export function Hero() {
  const { personalInfo } = useData()
  const { t } = useI18n()
  const { getIcon } = useSkillIcons()
  const [roleIndex, setRoleIndex] = useState(0)
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = setInterval(() => {
      if (!motion.matches) setRoleIndex(index => (index + 1) % roleKeys.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" aria-labelledby="home-title" className="mb-14 sm:mb-20">
      <div className="bento-grid sm:grid-cols-2 md:grid-cols-12">
        <div className="bento-tile flex flex-col items-start justify-center p-6 sm:col-span-2 sm:p-10 md:col-span-7 lg:min-h-[366px] lg:p-12">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-muted">
            <span className="h-2 w-2 rounded-full bg-success ring-[3px] ring-success/15" aria-hidden="true" />
            {t('hero.available')}
          </div>
          <h1 id="home-title" className="t-display mt-5 sm:mt-7">
            {personalInfo.name}
          </h1>
          <p className="mt-4 font-display text-xl font-bold tracking-tight sm:text-2xl">
            {t('hero.role')}
          </p>
          <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">{t('hero.blurb')}</p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-7">
            <Button href="/#personal-projects" variant="main">
              {t('hero.cta')}
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button onClick={() => setCvOpen(true)}>
              <FileText className="h-4 w-4" aria-hidden />
              {t('hero.viewCv')}
            </Button>
          </div>
        </div>

        <figure className="bento-tile portrait-tile flex flex-col overflow-hidden sm:col-span-2 md:col-span-5 md:row-span-2">
          <div className="relative min-h-[278px] flex-1 sm:min-h-[335px]">
            <img
              src="/images/koeuk-profile.png"
              alt={personalInfo.name}
              width={564}
              height={564}
              fetchPriority="high"
              className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-full object-contain object-bottom"
            />
          </div>
          <figcaption className="min-h-[3.5rem] border-t border-line bg-bw px-4 py-3 sm:px-5">
            <p className="sr-only">{t('hero.rolesEyebrow')}</p>
            <div className="overflow-hidden text-sm font-semibold leading-7 sm:text-base">
              <Transition name="role-swap">
                <span key={roleIndex} className="block">{t(roleKeys[roleIndex])}</span>
              </Transition>
            </div>
          </figcaption>
        </figure>

        <div className="bento-tile flex items-center gap-3 p-4 sm:p-5 md:col-span-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-base bg-soft text-muted">
            <MapPin className="h-[18px] w-[18px]" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="t-label mb-1">{t('hero.basedIn')}</p>
            <p className="font-display text-base font-bold leading-tight">{t('hero.location')}</p>
            <LocalTime />
          </div>
        </div>

        <div className="bento-tile flex flex-col justify-center px-4 py-4 sm:p-5 md:col-span-4">
          <p className="t-label mb-3">{t('hero.skillsEyebrow')}</p>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {stack.map(name => (
              <li key={name} className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <span
                  className="h-4 w-4 [&_svg]:h-full [&_svg]:w-full"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: getIcon(name) }}
                />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <SocialLinks />
        <ViewCount />
      </div>
      <CvViewer open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
