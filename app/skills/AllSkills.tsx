'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { useData, type Skill } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'
import { cn } from '@/lib/utils'

// Skills with a matching read-more article; the rest link to the article index.
const skillLinkMap: Record<string, string> = {
  HTML5: '/read-more/learn-html5',
  CSS3: '/read-more/learn-css3',
  JavaScript: '/read-more/learn-javascript',
  TypeScript: '/read-more/typescript-best-practices',
  'Vue.js': '/read-more/vue-composition-api',
  'Nuxt.js': '/read-more/learn-nuxt',
  'Tailwind CSS': '/read-more/learn-tailwind',
  Laravel: '/read-more/laravel-setup',
  Git: '/read-more/learn-git',
  'VS Code': '/read-more/learn-vscode',
}

const categories: Skill['category'][] = ['frontend', 'backend', 'tools']

export function AllSkills() {
  const { skills } = useData()
  const { t } = useI18n()
  const { getIcon } = useSkillIcons()

  return (
    <div className="[&>*:last-child]:mb-0">
      <PageHeader
        backHref="/#skills"
        backLabel={t('skills.backHome')}
        eyebrow={`${String(skills.length).padStart(2, '0')} ${t('nav.skills')}`}
        title={t('skills.all')}
        lead={t('skills.subtitle')}
      />

      {categories.map(category => {
        const categorySkills = skills.filter(skill => skill.category === category)
        if (categorySkills.length === 0) return null

        return (
          <Section
            key={category}
            eyebrow={`${categorySkills.length} ${t('nav.skills')}`}
            title={t(`skills.${category}`)}
            className="sm:mb-20"
          >
            <div className={cn('bento-grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4', category === 'tools' && 'lg:grid-cols-3')}>
              {categorySkills.map((skill, index) => (
                <Link
                  key={skill.name}
                  href={skillLinkMap[skill.name] ?? '/read-more'}
                  className={cn('bento-tile neo-press group relative flex flex-col gap-5 p-4 sm:p-5', category === 'frontend' && index === 0 && 'bg-tint lg:col-span-2')}
                >
                  <ArrowUpRight
                    className="absolute right-4 top-4 h-4 w-4 text-muted transition-colors group-hover:text-fg"
                    aria-hidden
                  />
                  <span
                    className="h-10 w-10 [&_svg]:h-full [&_svg]:w-full"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: getIcon(skill.name) }}
                  />
                  <span className="mt-auto">
                    <span className="block font-display text-base font-bold leading-tight sm:text-lg">{skill.name}</span>
                    <span className="mt-2 flex items-center gap-2">
                      <span className="block h-1.5 flex-1 overflow-hidden rounded-pill bg-soft">
                        <span className="block h-full rounded-pill bg-main" style={{ width: `${skill.level}%` }} />
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted">{skill.level}%</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </Section>
        )
      })}
    </div>
  )
}
