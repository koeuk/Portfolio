'use client'

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

export interface AccordionItem {
  id: string
  title: ReactNode
  /** Optional emoji or icon shown in an accent square before the title */
  icon?: ReactNode
  content: ReactNode
}

/**
 * FAQ-style list: one row per item, click a row to slide its content open.
 * One item is open at a time; the first starts open.
 */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <ul className="divide-y divide-border/20 border-y border-border/20">
      {items.map((item, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        return (
          <li key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={panelId}
                className="group flex w-full items-center gap-5 py-5 text-left"
              >
                {item.icon && (
                  <span
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-base border-2 border-border bg-main text-xl text-main-fg"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="t-h3 flex-1 transition-colors group-hover:text-main">{item.title}</span>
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
                <div className={`pb-5 ${item.icon ? 'pl-16' : ''}`}>{item.content}</div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
