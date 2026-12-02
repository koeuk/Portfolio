'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface Feature {
  icon: string
  title: string
  description: string
}

/**
 * Features as an FAQ-style accordion: one row per feature, click to slide its
 * description open. One item is open at a time; the first starts open.
 */
export function FeatureAccordion({ features }: { features: Feature[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <ul className="divide-y divide-border/20 border-y border-border/20">
      {features.map((feature, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        return (
          <li key={feature.title}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={panelId}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                <span
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-base border-2 border-border bg-main text-xl text-main-fg"
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <span className="t-h3 flex-1 transition-colors group-hover:text-main">{feature.title}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pl-16 leading-relaxed text-fg/80">{feature.description}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
