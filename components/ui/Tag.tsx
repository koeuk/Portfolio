import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Technology / category chip. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'neo-chip inline-flex items-center px-2.5 py-0.5 text-xs font-heading',
        className,
      )}
    >
      {children}
    </span>
  )
}
