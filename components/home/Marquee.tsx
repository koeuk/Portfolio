'use client'

import { useData } from '@/lib/data'

/**
 * Full-bleed accent band with the tech stack scrolling past. Decorative (the
 * same skills are listed in the Skills section), so it is hidden from screen
 * readers; it stands still when reduced motion is preferred.
 */
export function Marquee() {
  const { skills } = useData()
  const names = skills.map(skill => skill.name)

  return (
    <div className="mb-20 overflow-hidden border-y-2 border-border bg-main py-4 text-main-fg sm:mb-28" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map(copy => (
          <ul key={copy} className="flex shrink-0 items-center">
            {names.map((name, index) => (
              <li key={`${name}-${index}`} className="flex items-center font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
                <span className="px-6">{name}</span>
                <span className="text-base">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
