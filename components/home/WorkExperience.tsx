'use client'

import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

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

  return (
    <Section id="work-experience" title={t('workExperience.title')}>
      <ol className="bento-grid md:grid-cols-3 lg:grid-cols-[1.18fr_1fr_1fr]">
        {jobs.map(job => (
          <li key={job.key} className={cn('bento-tile flex flex-col items-start gap-4 p-5 sm:p-6', job.current && 'bg-tint')}>
            <div className="flex w-full items-start justify-between gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-base border border-line bg-white p-1.5">
                <img src={job.image} alt="" className="h-full w-full object-contain" loading="lazy" />
              </span>
              {job.current && (
                <span className="neo-chip gap-1.5 bg-bw">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  {t('workExperience.present')}
                </span>
              )}
            </div>
            <div className="flex-1">
              <p className="t-label mb-2">{t(`workExperience.${job.key}.period`)}</p>
              <h3 className="t-h3">{t(`workExperience.${job.key}.role`)}</h3>
            </div>
            {job.link && (
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                {t('workExperience.view')}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
