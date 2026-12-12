import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Shared bento tile for informational content. */
export function Card({
  as: Tag = 'div',
  tone = 'bw',
  press = true,
  className,
  children,
  ...props
}: {
  as?: ElementType
  tone?: 'main' | 'bw'
  /** Lift on hover; on by default, pass `press={false}` to keep a card still */
  press?: boolean
  className?: string
  children: ReactNode
  [prop: string]: unknown
}) {
  return (
    <Tag
      className={cn(
        'bento-tile reveal-on-scroll p-5 sm:p-6',
        tone === 'main' ? 'bg-main text-main-fg' : 'bg-bw text-fg',
        press && 'neo-press',
        className,
      )}
      data-card-static={press ? undefined : ''}
      {...props}
    >
      {children}
    </Tag>
  )
}
