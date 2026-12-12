'use client'

import type { ReactNode } from 'react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Card } from '@/components/ui/Card'

/** Closing summary box for read-more articles; its heading follows the site language. */
export function ArticleSummary({ children }: { children: ReactNode }) {
  const { t } = useI18n()

  return (
    <Card press={false} className="space-y-3 bg-tint">
      <h2 className="!mt-0">{t('blog.summary')}</h2>
      {children}
    </Card>
  )
}
