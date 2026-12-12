import type { ComponentPropsWithRef } from 'react'
import { ArrowUpRight, CircleCheck, CircleDot } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ExperienceEntry {
  id: string
  role: string
  period: string
  description: string
  logoSrc: string
  isCurrent: boolean
  link?: { href: string; label: string }
}

export interface ExperienceTimelineProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  entries: ExperienceEntry[]
  emptyMessage?: string
}

export function ExperienceTimeline({
  entries,
  emptyMessage = 'No work experience to show.',
  className,
  ...props
}: ExperienceTimelineProps) {
  return (
    <div className={cn('w-full', className)} {...props}>
      {entries.length === 0 ? (
        <p className="text-sm text-muted">{emptyMessage}</p>
      ) : (
        <ol role="list">
          {entries.map(entry => {
            const Marker = entry.isCurrent ? CircleDot : CircleCheck

            return (
              <li
                key={entry.id}
                aria-current={entry.isCurrent ? 'true' : undefined}
                className="reveal-on-scroll relative grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-3 pb-8 before:absolute before:left-3 before:top-5 before:h-full before:w-px before:-translate-x-1/2 before:bg-border/40 last:pb-0 last:before:hidden sm:gap-x-5 sm:pb-10 sm:before:top-6"
              >
                <Marker
                  aria-hidden="true"
                  className={cn('relative mt-2 h-6 w-6 rounded-full bg-bg text-muted sm:mt-3', entry.isCurrent && 'text-accent')}
                  strokeWidth={1.75}
                />
                <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 sm:gap-x-4">
                  <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-base border border-line bg-white p-1.5 sm:h-12 sm:w-12">
                    <img src={entry.logoSrc} alt="" className="h-full w-full object-contain" loading="lazy" />
                  </span>
                  <div className="flex min-w-0 flex-col items-start gap-1 lg:flex-row lg:justify-between lg:gap-6">
                    <h3 className="t-h3">{entry.role}</h3>
                    <p className={cn('t-label lg:shrink-0 lg:pt-1', entry.isCurrent && 'text-accent')}>{entry.period}</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 sm:col-start-2">
                    <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{entry.description}</p>
                    {entry.link && (
                      <a
                        href={entry.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                      >
                        {entry.link.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
