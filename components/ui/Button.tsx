import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'main' | 'neutral' | 'ink'

const base =
  'inline-flex min-h-10 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-base border border-line px-4 py-2.5 text-center text-sm font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  main: 'border-transparent bg-main text-main-fg hover:bg-main/90',
  neutral: 'bg-bw text-fg hover:border-accent/35 hover:bg-tint hover:text-accent',
  ink: 'border-transparent bg-fg text-bg hover:bg-fg/85',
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
