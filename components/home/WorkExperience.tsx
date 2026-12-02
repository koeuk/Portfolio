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

/** Jobs as rows of one bordered list: number, logo, role and period, with the current one marked. */
export function WorkExperience() {
  const { t } = useI18n()

  return (
    <Section id="work-experience" index="03" eyebrow={t('nav.workExperience')} title={t('workExperience.title')}>
      <ol className="neo reveal-on-scroll divide-y-2 divide-border/10 overflow-hidden">
        {jobs.map((job, index) => (
          <li
            key={job.key}
            className={cn(
              'grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 p-5 sm:grid-cols-[3rem_auto_minmax(0,1fr)_auto] sm:gap-x-6 sm:px-6',
              job.current && 'bg-main/25',
            )}
          >
            <span className="hidden font-mono text-sm font-semibold tabular-nums text-muted sm:block">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-base border-2 border-border bg-white p-2">
              <img src={job.image} alt="" className="h-full w-full object-contain" loading="lazy" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="t-h3">{t(`workExperience.${job.key}.role`)}</h3>
                {job.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-base border-2 border-border bg-bw px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                    {t('workExperience.present')}
                  </span>
                )}
              </div>
              <p className="t-label mt-1.5">{t(`workExperience.${job.key}.period`)}</p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              {job.link && (
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-base border-2 border-border bg-bw px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-main hover:text-main-fg hover:shadow-brutal-sm"
                >
                  {t('workExperience.view')}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
