import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Flat bordered surface with a hard shadow. `tone="main"` fills it with the
 * accent for a highlighted block.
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
  /** Lift on hover; on by default, pass `press={false}` to keep a card still */
  press?: boolean
  className?: string
  children: ReactNode
  [prop: string]: unknown
}) {
  return (
    <Tag
      className={cn(
        'neo reveal-on-scroll p-5 sm:p-6',
        tone === 'main' ? 'bg-main text-main-fg' : 'bg-bw text-fg',
        press && 'neo-press',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
