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
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t('common.backToTop')}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-base border-2 border-border/15 bg-main text-main-fg shadow-brutal transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </Transition>
  )
}
