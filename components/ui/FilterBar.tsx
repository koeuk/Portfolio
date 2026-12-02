import { cn } from '@/lib/utils'

/**
 * Row of toggle chips for filtering a list (years, moods, categories). The
 * selected one is filled with the accent. Scrolls sideways on narrow screens
 * when `scroll` is set, otherwise wraps.
 */
export function FilterBar<T extends string>({
  options,
  active,
  onChange,
  label,
  scroll = false,
  className,
}: {
  options: { value: T; label: string }[]
  active: T
  onChange?: (value: T) => void
  /** Accessible name for the group */
  label: string
  scroll?: boolean
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'flex gap-2',
        scroll ? 'overflow-x-auto pb-2 pr-2 pt-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' : 'flex-wrap',
        className,
      )}
    >
      {options.map(option => {
        const selected = option.value === active
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange?.(option.value)}
            aria-pressed={selected}
            className={cn(
              'flex-shrink-0 whitespace-nowrap rounded-base border-2 border-border/15 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-[transform,box-shadow,background-color] duration-150',
              selected
                ? 'bg-main text-main-fg shadow-brutal-sm'
                : 'bg-bw text-fg hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-sm',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
