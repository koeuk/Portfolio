'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Tag } from '@/components/ui/Tag'
import type { Experience } from '@/lib/data'

/**
 * A personal project as a card: screenshot, period, title, company, a short
 * description and the first few technologies. Used on the home page and /experience.
 */
export function ProjectCard({
  experience,
  number,
  maxTags = 3,
  titleAs: Title = 'h3',
}: {
  experience: Experience
  /** Shown as a small index badge on the screenshot */
  number?: number
  maxTags?: number
  titleAs?: 'h2' | 'h3'
}) {
  const { t } = useI18n()
  const role = t(`experience.${experience.id}.role`)
  const extraTags = experience.technologies.length - maxTags

  return (
    <Link
      href={experience.path ?? `/experience/${experience.id}`}
      className="neo neo-press reveal-on-scroll group flex h-full flex-col overflow-hidden text-fg"
    >
      <div className="relative aspect-video overflow-hidden border-b-2 border-border bg-soft">
        {experience.images?.[0] && (
          <img
            src={experience.images[0]}
            alt={role}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        )}
        {number !== undefined && (
          <span className="absolute left-3 top-3 rounded-base border-2 border-border bg-bw px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums">
            {String(number).padStart(2, '0')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="t-label">{experience.period}</span>
          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-base border-2 border-border bg-bw transition-colors group-hover:bg-main group-hover:text-main-fg">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>

        <Title className="t-h3 mt-3">{role}</Title>
        <p className="mt-1 truncate text-sm text-muted">{t(`experience.${experience.id}.company`)}</p>
        <p className="mt-3 line-clamp-3 flex-grow text-sm leading-relaxed text-fg/80">
          {t(`experience.${experience.id}.description`)}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {experience.technologies.slice(0, maxTags).map(technology => (
            <Tag key={technology}>{technology}</Tag>
          ))}
          {extraTags > 0 && <span className="font-mono text-[11px] font-semibold text-muted">+{extraTags}</span>}
        </div>
      </div>
    </Link>
  )
}
