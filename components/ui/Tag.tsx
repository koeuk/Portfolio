import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Technology / category chip. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('neo-chip', className)}>{children}</span>
}
