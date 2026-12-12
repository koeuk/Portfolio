import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A titled block with an optional eyebrow, description and action.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  aside,
  className,
  children,
}: {
  id?: string
  /** Small label above the title */
  eyebrow?: ReactNode
  title: ReactNode
  /** One line under the title */
  description?: ReactNode
  /** Small note or link shown at the right of the title */
  aside?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={cn('mb-14 sm:mb-20', className)}>
      <header className="reveal-on-scroll mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-8">
        <div className="min-w-0">
          {eyebrow && <p className="t-label mb-2 text-accent">{eyebrow}</p>}
          <h2 className="t-h2">{title}</h2>
          {description && <p className="mt-2 text-base text-muted">{description}</p>}
        </div>
        {aside && <div className="text-sm">{aside}</div>}
      </header>
      {children}
    </section>
  )
}
