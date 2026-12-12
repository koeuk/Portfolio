'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Transition } from '@/components/ui/Transition'

export function BackToTop() {
  const { t } = useI18n()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Transition name="fade" show={isVisible}>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label={t('common.backToTop')}
        className="fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bw text-accent shadow-brutal transition-colors hover:bg-tint sm:bottom-6 sm:right-6 sm:h-12 sm:w-12"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </Transition>
  )
}
