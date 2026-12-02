import type { ReactNode } from 'react'
import { BackLink } from '@/components/ui/BackLink'

/**
 * Top of every inner page: back button, optional eyebrow, heading, subtitle,
 * lead and a row of actions, closed by an ink rule. Sits inside the page column.
 */
export function PageHeader({
  backHref = '/',
  backLabel,
  eyebrow,
  title,
  subtitle,
  lead,
  actions,
}: {
  backHref?: string
  /** Defaults to the translated "Back"; pass `null` to hide the back button */
  backLabel?: ReactNode
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  lead?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="reveal mb-14 border-b-2 border-border/10 pb-10 sm:mb-16">
      {backLabel !== null && (
        <div className="mb-10">
          <BackLink href={backHref}>{backLabel}</BackLink>
        </div>
      )}
      {eyebrow && <p className="t-label mb-4">{eyebrow}</p>}
      <h1 className="t-h1">{title}</h1>
      {subtitle && <div className="mt-4 text-lg text-muted sm:text-xl">{subtitle}</div>}
      {lead && <p className="t-lead mt-6 max-w-2xl">{lead}</p>}
      {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  )
}
