'use client'

import { useState } from 'react'
import { PenLine } from 'lucide-react'
import { FeelingList, MoodFilter } from '@/components/about/Feelings'
import { useI18n } from '@/components/providers/I18nProvider'
import { FilterBar } from '@/components/ui/FilterBar'
import { Card } from '@/components/ui/Card'
import { useFeelings } from '@/lib/feelings'

const views = [
  { key: 'post', label: 'Post', icon: '📝' },
  { key: 'feeling', label: 'Feeling', icon: '💭' },
] as const

type View = (typeof views)[number]['key']

/** Blog tab of My Info: posts (none yet) and feeling entries filtered by mood. */
export function Blog() {
  const { t } = useI18n()
  const { posts: feelings } = useFeelings()
  const [activeView, setActiveView] = useState<View>('post')
  const [activeMood, setActiveMood] = useState('all')

  const feelingPosts = activeMood === 'all' ? feelings : feelings.filter(feeling => feeling.category === activeMood)

  return (
    <section id="blog">
      <header className="mb-5">
        <h2 className="t-h2">{t('blog.title')}</h2>
        <p className="mt-2 text-muted">{t('blog.subtitle')}</p>
      </header>

      <FilterBar
        label="Blog view"
        options={views.map(view => ({ value: view.key, label: `${view.icon} ${view.label}` }))}
        active={activeView}
        onChange={setActiveView}
        className="bento-tile p-3"
      />

      {activeView === 'post' ? (
        <Card press={false} className="mt-5 bg-tint py-12 text-center sm:py-14">
          <PenLine className="mx-auto h-8 w-8 text-accent" aria-hidden />
          <p className="t-h3 mt-4">No posts yet</p>
          <p className="mt-2 text-muted">New articles are on the way — check back soon.</p>
        </Card>
      ) : (
        <>
          <MoodFilter active={activeMood} onChange={setActiveMood} className="mt-6" />
          <FeelingList posts={feelingPosts} className="mt-10" />
        </>
      )}
    </section>
  )
}
