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
    <Section id="about" index="04" eyebrow={t('nav.about')} title={t('about.title')} className="mb-0 sm:mb-0">
      <div className="grid gap-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-14 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Photo as a tilted sticker on an accent block */}
        <div className="relative mx-auto w-full max-w-[280px] md:max-w-none">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-card border-2 border-border bg-main" aria-hidden="true" />
          <img
            src={personalInfo.image}
            alt={personalInfo.name}
            className="relative aspect-square w-full -rotate-2 rounded-card border-2 border-border object-cover transition-transform duration-300 hover:rotate-0"
            loading="lazy"
          />
        </div>

        <div className="min-w-0">
          <p className="t-lead text-fg">{t('about.bio')}</p>

          <h3 className="t-label mb-4 mt-10">{t('about.keySkills')}</h3>
          <ul className="flex flex-wrap gap-2">
            {badgeKeys.map(badge => (
              <li key={badge}>
                <Tag className="px-2.5 py-1 text-xs">{t(badge)}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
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
