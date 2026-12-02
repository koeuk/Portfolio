import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A titled block: an optional numbered eyebrow ("01 / Skills"), the title,
 * an optional note or link on the right, and an ink rule underneath.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  aside,
  className,
  children,
}: {
  id?: string
  /** Section number shown in the eyebrow, e.g. "01" */
  index?: string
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
  const label = index || eyebrow

  return (
    <section id={id} className={cn('mb-20 sm:mb-28', className)}>
      <header className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b-2 border-border/10 pb-5">
        <div className="min-w-0">
          {label && (
            <p className="t-label mb-3 flex items-center gap-2">
              {index && <span className="bg-fg px-1.5 py-0.5 text-bg">{index}</span>}
              {eyebrow}
            </p>
          )}
          <h2 className="t-h2">{title}</h2>
          {description && <p className="mt-2 text-base text-muted">{description}</p>}
        </div>
        {aside && <div className="text-sm">{aside}</div>}
      </header>
      {children}
    </section>
  )
}
