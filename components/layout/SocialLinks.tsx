import { useData } from '@/lib/data'
import { cn } from '@/lib/utils'

/** GitHub / LinkedIn / Telegram / Facebook as square bordered icon buttons, from lib/data socials. */
export function SocialLinks({ className }: { className?: string }) {
  const { socials } = useData()
  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {socials.map(social => (
        <a
          key={social.href}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          title={social.tooltip}
          className="flex h-10 w-10 items-center justify-center rounded-base border-2 border-border/15 bg-bw text-fg transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-main hover:text-main-fg hover:shadow-brutal-sm"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
            <path d={social.path} />
          </svg>
        </a>
      ))}
    </div>
  )
}
