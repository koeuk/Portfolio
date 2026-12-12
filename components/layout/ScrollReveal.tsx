'use client'

import { useEffect } from 'react'

const REVEAL_SELECTOR = '.reveal-on-scroll'
const PENDING_REVEAL = `${REVEAL_SELECTOR}:not([data-revealed])`
const STAGGER_MS = 55
const MAX_STAGGER = 4

function visitPendingReveals(node: Node, visit: (element: HTMLElement) => void) {
  if (!(node instanceof Element)) return
  if (node instanceof HTMLElement && node.matches(PENDING_REVEAL)) visit(node)
  node.querySelectorAll<HTMLElement>(PENDING_REVEAL).forEach(visit)
}

/**
 * Fades `.reveal-on-scroll` elements up the first time they scroll into view
 * (styles in globals.css). Renders nothing; mounted once in AppShell.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      entries => {
        entries
          .filter(entry => entry.isIntersecting && !entry.target.hasAttribute('data-revealed'))
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          )
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement
            observer.unobserve(element)
            element.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms`)
            // A data attribute, not a class: React rewrites className on re-render and would drop it
            element.dataset.revealed = ''
          })
      },
      { rootMargin: '-64px 0px -24px 0px' },
    )

    const observe = (element: HTMLElement) => observer.observe(element)
    const unobserve = (element: HTMLElement) => observer.unobserve(element)
    visitPendingReveals(document.body, observe)

    // Focused content must be readable immediately, including during the stagger.
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return

      let element = event.target.closest<HTMLElement>(REVEAL_SELECTOR)
      while (element) {
        unobserve(element)
        element.dataset.revealed = 'instant'
        element = element.parentElement?.closest<HTMLElement>(REVEAL_SELECTOR) ?? null
      }
    }
    document.addEventListener('focusin', revealFocused)

    const mutations = new MutationObserver(records => {
      for (const { addedNodes, removedNodes } of records) {
        removedNodes.forEach(node => visitPendingReveals(node, unobserve))
        addedNodes.forEach(node => visitPendingReveals(node, observe))
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('focusin', revealFocused)
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])

  return null
}
