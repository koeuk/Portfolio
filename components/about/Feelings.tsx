import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { FilterBar } from '@/components/ui/FilterBar'
import { Tag } from '@/components/ui/Tag'
import type { FeelingPost } from '@/lib/feelings'
import { cn } from '@/lib/utils'

/** Mood filter for the feeling entries (shared by the My Info blog tab and /blog). */
export const moods = [
  { label: 'All', value: 'all' },
  { label: 'Happy', value: 'Happy' },
  { label: 'Reflective', value: 'Reflective' },
  { label: 'Grateful', value: 'Grateful' },
  { label: 'Challenging', value: 'Challenging' },
  { label: 'Hopeful', value: 'Hopeful' },
]

export function MoodFilter({
  active,
  onChange,
  className,
}: {
  active: string
  onChange?: (mood: string) => void
  className?: string
}) {
  return <FilterBar label="Filter by mood" options={moods} active={active} onChange={onChange} className={className} />
}

/** Entries linking to /blog/<slug>, with an empty state for each mood. */
export function FeelingList({
  posts,
  titleAs: TitleTag = 'h3',
  className,
}: {
  posts: FeelingPost[]
  titleAs?: 'h2' | 'h3'
  className?: string
}) {
  if (posts.length === 0) {
    return (
      <Card className={cn('py-12 text-center sm:py-12', className)}>
        <p className="t-lead">No entries for this mood yet.</p>
      </Card>
    )
  }

  return (
    <div className={cn('bento-grid sm:grid-cols-2', className)}>
      {posts.map(post => (
        <Link key={post.id} href={`/blog/${post.slug}`} className="bento-tile neo-press flex items-start gap-4 p-5 text-fg sm:gap-5 sm:p-6">
          {post.image ? (
            <img
              src={post.image}
              alt=""
              className="h-14 w-14 flex-shrink-0 rounded-base bg-tint object-cover"
              loading="lazy"
            />
          ) : (
            <span
              className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-base bg-tint text-3xl"
              aria-hidden="true"
            >
              {post.emoji}
            </span>
          )}
          <span className="block min-w-0 flex-1">
            <span className="t-label flex flex-wrap items-center gap-x-2">
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span className="text-fg">{post.category}</span>
            </span>
            <TitleTag className="t-h3 mt-2">{post.title}</TitleTag>
            <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-muted sm:text-base">{post.body}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </span>
          </span>
        </Link>
      ))}
    </div>
  )
}
