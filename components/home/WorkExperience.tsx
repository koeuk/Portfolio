'use client'

import { useI18n } from '@/components/providers/I18nProvider'
import { Section } from '@/components/ui/Section'
import { ExperienceTimeline } from '@/components/ui/experience-timeline'

interface Job {
  key: string
  current: boolean
  image: string
  link?: string
}

const jobs: Job[] = [
  {
    key: 'opsMobileInternship',
    current: true,
    image: '/images/work/ops.png',
  },
  {
    key: 'staff',
    current: false,
    image: '/images/work/vehabooking.png',
    link: 'https://vehabooking.com/',
  },
  {
    key: 'internship',
    current: false,
    image: '/images/work/itsolution.svg',
  },
]

export function WorkExperience() {
  const { t } = useI18n()
  const entries = jobs.map(job => ({
    id: job.key,
    role: t(`workExperience.${job.key}.role`),
    period: t(`workExperience.${job.key}.period`),
    description: t(`workExperience.${job.key}.description`),
    logoSrc: job.image,
    isCurrent: job.current,
    link: job.link ? { href: job.link, label: t('workExperience.view') } : undefined,
  }))

  return (
    <Section id="work-experience" title={t('workExperience.title')}>
      <ExperienceTimeline entries={entries} />
    </Section>
  )
}
