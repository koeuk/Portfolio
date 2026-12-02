'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { useData, type Skill } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'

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

      {categories.map((category, categoryIndex) => {
        const categorySkills = skills.filter(skill => skill.category === category)
        if (categorySkills.length === 0) return null

        return (
          <Section
            key={category}
            index={String(categoryIndex + 1).padStart(2, '0')}
            eyebrow={`${categorySkills.length} ${t('nav.skills')}`}
            title={t(`skills.${category}`)}
            className="sm:mb-20"
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {categorySkills.map(skill => (
                <Link
                  key={skill.name}
                  href={skillLinkMap[skill.name] ?? '/read-more'}
                  className="neo neo-press reveal-on-scroll group relative flex flex-col gap-5 p-5"
                >
                  <ArrowUpRight
                    className="absolute right-4 top-4 h-4 w-4 text-muted transition-colors group-hover:text-fg"
                    aria-hidden
                  />
                  <span
                    className="h-11 w-11 [&_svg]:h-full [&_svg]:w-full"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: getIcon(skill.name) }}
                  />
                  <span className="mt-auto">
                    <span className="block font-display text-base font-bold leading-tight sm:text-lg">{skill.name}</span>
                    <span className="mt-2 flex items-center gap-2">
                      <span className="block h-2 flex-1 overflow-hidden rounded-[2px] border-2 border-border bg-bw">
                        <span className="block h-full bg-main" style={{ width: `${skill.level}%` }} />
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
