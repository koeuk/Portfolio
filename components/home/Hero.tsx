'use client'

import { useEffect, useState } from 'react'
import { ArrowDownRight, FileText, MapPin } from 'lucide-react'
import { CvViewer } from '@/components/home/CvViewer'
import { ViewCount } from '@/components/home/ViewCount'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Elias, type EliasBook } from '@/components/ui/elias-author-hero'
import { useData } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'

const coverStyles = [
  { art: 'path', colors: { cover: '#e2daf0', type: '#20182b', spine: '#a99bc9' } },
  { art: 'lamp', colors: { cover: '#d3e3d2', type: '#19251d', spine: '#88aa91' } },
  { art: 'days', colors: { cover: '#d3e6f1', type: '#172333', spine: '#8fb5cc' } },
] satisfies Pick<EliasBook, 'art' | 'colors'>[]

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
  const { experiences, personalInfo } = useData()
  const { t } = useI18n()
  const { getIcon } = useSkillIcons()
  const [cvOpen, setCvOpen] = useState(false)

  const books = experiences.slice(0, coverStyles.length).map((project, index) => {
    const title = t(`experience.${project.id}.role`)

    return {
      ...coverStyles[index],
      label: title,
      title,
      href: project.path ?? `/experience/${project.id}`,
      linkLabel: `${t('hero.viewProject')} ${title}`,
      coverLines: [title],
      topics: [project.period],
      chapter: t('nav.personalProjects'),
      chapterTitle: title,
      text: t(`experience.${project.id}.company`),
    }
  })

  return (
    <>
      <Elias
        id="home"
        className="mb-14 sm:mb-20"
        name={{ first: 'Koeuk', last: 'Dev' }}
        intro={{
          roles: [t('hero.available')],
          headline: [t('hero.role')],
          description: t('hero.blurb'),
        }}
        portrait={{
          src: personalInfo.image,
          alt: personalInfo.name,
          width: 320,
          height: 320,
        }}
        books={books}
        bookCard={{
          href: '/#personal-projects',
          open: t('hero.openProject'),
          close: t('common.close'),
          folio: '1',
        }}
        splash={{ openAt: 0.85, openDuration: 0.65, fontTimeout: 0.45 }}
        motion={{
          delays: { first: 0, last: 0.08, portrait: 0.15, book: 0.22, intro: 0.25, socials: 0.3 },
          letterStagger: 0.04,
          bookCycle: 6,
          spotlight: { readyAfter: 1.15 },
        }}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button href="/#personal-projects" variant="main" className="lg:px-2.5 lg:text-xs xl:px-4 xl:text-sm">
              {t('hero.cta')}
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button onClick={() => setCvOpen(true)} className="lg:px-2.5 lg:text-xs xl:px-4 xl:text-sm">
              <FileText className="h-4 w-4" aria-hidden />
              {t('hero.viewCv')}
            </Button>
          </div>
        }
        details={
          <div className="grid gap-3">
            <div>
              <p className="t-label mb-1">{t('hero.basedIn')}</p>
              <p className="flex items-start gap-1.5 text-sm font-semibold">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {t('hero.location')}
              </p>
              <LocalTime />
            </div>
            <div className="border-t border-line pt-3">
              <p className="t-label mb-2">{t('hero.skillsEyebrow')}</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-2">
                {stack.map(name => (
                  <li key={name} className="inline-flex items-center gap-1.5 text-sm font-medium">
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
        }
        footer={
          <div className="flex flex-wrap items-center gap-2">
            <SocialLinks className="gap-1.5" />
            <ViewCount />
          </div>
        }
      />
      <CvViewer open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  )
}
