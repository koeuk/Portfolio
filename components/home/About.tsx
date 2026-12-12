'use client'

import { Download, UserRound } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { Tag } from '@/components/ui/Tag'
import { useData } from '@/lib/data'

const badgeKeys = [
  'badge.frontend',
  'badge.responsive',
  'badge.typescript',
  'badge.frameworks',
  'badge.uiux',
  'badge.problemSolving',
]

export function About() {
  const { personalInfo } = useData()
  const { t } = useI18n()

  return (
    <Section id="about" title={t('about.title')} className="mb-0 sm:mb-0">
      <div className="bento-grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="bento-tile reveal-on-scroll relative min-h-64 overflow-hidden bg-tint sm:min-h-full">
          <img
            src={personalInfo.image}
            alt={personalInfo.name}
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        <div className="bento-tile reveal-on-scroll flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
          <p className="t-lead text-fg">{t('about.bio')}</p>

          <h3 className="t-label mb-3 mt-7">{t('about.keySkills')}</h3>
          <ul className="flex flex-wrap gap-2">
            {badgeKeys.map(badge => (
              <li key={badge}>
                <Tag className="px-2.5 py-1 text-xs">{t(badge)}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button href="/about-me/my-info" variant="main">
              <UserRound className="h-4 w-4" aria-hidden />
              {t('nav.myInfo')}
            </Button>
            <Button href="/resume.pdf">
              <Download className="h-4 w-4" aria-hidden />
              {t('about.downloadResume')}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
