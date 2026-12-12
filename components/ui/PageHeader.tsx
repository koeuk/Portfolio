import type { ReactNode } from 'react'
import { BackLink } from '@/components/ui/BackLink'
import { cn } from '@/lib/utils'

/**
 * The opening tile for an inner page, with an optional adjacent media tile.
 */
export function PageHeader({
  backHref = '/',
  backLabel,
  eyebrow,
  title,
  subtitle,
  lead,
  actions,
  media,
}: {
  backHref?: string
  /** Defaults to the translated "Back"; pass `null` to hide the back button */
  backLabel?: ReactNode
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  lead?: ReactNode
  actions?: ReactNode
  media?: ReactNode
}) {
  return (
    <header className={cn('bento-grid reveal-on-scroll mb-8 sm:mb-10', media && 'sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]')}>
      <div className="bento-tile flex flex-col items-start justify-center p-6 sm:p-9 lg:p-11">
        {backLabel !== null && (
          <div className="mb-6 sm:mb-8">
            <BackLink href={backHref}>{backLabel}</BackLink>
          </div>
        )}
        {eyebrow && <p className="t-label mb-3 text-accent">{eyebrow}</p>}
        <h1 className="t-h1 break-words">{title}</h1>
        {subtitle && <div className="mt-3 text-lg text-muted sm:text-xl">{subtitle}</div>}
        {lead && <p className="t-lead mt-4 max-w-2xl">{lead}</p>}
        {actions && <div className="mt-6 flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
      {media}
    </header>
  )
}
