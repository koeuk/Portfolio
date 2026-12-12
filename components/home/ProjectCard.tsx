'use client'

import Link from 'next/link'
import { ArrowUpRight, Layers3 } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Tag } from '@/components/ui/Tag'
import type { Experience } from '@/lib/data'
import { cn } from '@/lib/utils'

export function ProjectCard({
  experience,
  compact = false,
  titleAs: Title = 'h3',
}: {
  experience: Experience
  compact?: boolean
  titleAs?: 'h2' | 'h3'
}) {
  const { t } = useI18n()
  const role = t(`experience.${experience.id}.role`)
  const image = experience.images?.[0]

  return (
    <Link
      href={experience.path ?? `/experience/${experience.id}`}
      className="bento-tile neo-press project-tile group flex flex-col overflow-hidden p-2.5 text-fg"
    >
      <div className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-base bg-soft',
        compact ? 'aspect-[16/10] px-2.5 pt-2.5' : 'h-48 px-5 pt-5 sm:h-56 sm:px-7 sm:pt-7 lg:h-[clamp(12rem,20vw,17.5rem)]',
      )}>
        {image ? (
          <img
            src={image}
            alt=""
            className="h-full w-full rounded-t-lg border border-black/10 bg-white object-cover object-top shadow-brutal motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1"
            loading="lazy"
          />
        ) : (
          <Layers3 className="h-12 w-12 text-accent" aria-hidden />
        )}
      </div>

      <div className={cn(
        'relative flex flex-1',
        compact ? 'px-2 pb-2 pt-3' : 'items-start justify-between gap-3 px-3 pb-3 pt-4 sm:px-4 sm:pb-4',
      )}>
        <div className={cn('min-w-0', compact && 'flex flex-1 flex-col')}>
          <p className={cn('t-label mb-1.5', compact && 'pr-9')}>{experience.period}</p>
          <Title className={cn(
            'font-display font-bold leading-tight tracking-tight',
            compact ? 'pr-8 text-lg' : 'text-xl sm:text-2xl',
          )}>{role}</Title>
          <p className="mt-1 text-sm text-muted">{t(`experience.${experience.id}.company`)}</p>
          <ul className={cn('flex flex-wrap gap-1.5', compact ? 'mt-auto pt-3' : 'mt-3')}>
            {experience.technologies.slice(0, 3).map(technology => (
              <li key={technology}><Tag>{technology}</Tag></li>
            ))}
          </ul>
        </div>
        <span className={cn(
          'flex shrink-0 items-center justify-center rounded-full border border-line bg-bw text-muted transition-colors group-hover:border-accent/30 group-hover:text-accent',
          compact ? 'absolute right-2 top-3 h-7 w-7' : 'h-10 w-10',
        )}>
          <ArrowUpRight className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} aria-hidden />
        </span>
      </div>
    </Link>
  )
}
