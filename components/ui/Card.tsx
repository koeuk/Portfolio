import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Elevated surface card with subtle micro-border and soft shadow.
 */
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
  /** Gentle lift on hover; on by default, pass `press={false}` to keep a card still */
  press?: boolean
  className?: string
  children: ReactNode
  [prop: string]: unknown
}) {
  return (
    <Tag
      className={cn(
        'neo reveal-on-scroll rounded-2xl p-4 sm:p-5',
        tone === 'main'
          ? 'border-main/50 bg-gradient-to-br from-main/15 via-bw to-main/5 text-fg shadow-md shadow-main/10'
          : 'bg-bw text-fg border border-border/80 shadow-sm',
        press && 'neo-press',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
