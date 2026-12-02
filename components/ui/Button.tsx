import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'main' | 'neutral' | 'ink'

// Flat block with an ink border and a hard shadow; lifts on hover, sinks on press.
const base =
  'inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-base border-2 border-border/15 px-5 py-2.5 text-center text-sm font-semibold shadow-brutal-sm transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  main: 'bg-main text-main-fg',
  neutral: 'bg-bw text-fg hover:bg-soft',
  ink: 'bg-fg text-bg',
}

export const buttonClass = (variant: Variant = 'neutral', className?: string) => cn(base, variants[variant], className)

/**
 * A button, or a link styled as one when `href` is given. External links
 * (http…, mailto:, files) open in a new tab.
 */
export function Button({
  href,
  variant = 'neutral',
  className,
  children,
  ...props
}: {
  href?: string
  variant?: Variant
  className?: string
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>) {
  const classes = buttonClass(variant, className)

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href) || /\.(pdf|zip)$/.test(href)
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
