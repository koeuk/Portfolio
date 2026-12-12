'use client'

import { ArrowRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { useData, type Skill } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'
import { cn } from '@/lib/utils'

const categories: Skill['category'][] = ['frontend', 'backend', 'tools']

export function Skills() {
  const { skills } = useData()
  const { t } = useI18n()
  const { getIcon } = useSkillIcons()

  return (
    <Section
      id="skills"
      title={t('skills.title')}
      description={t('skills.subtitle')}
      aside={
        <Button href="/skills">
          {t('skills.seeMore')}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      }
    >
      <div className="bento-grid md:grid-cols-5 lg:grid-cols-2">
        {categories.map(category => {
          const list = skills.filter(skill => skill.category === category)
          return (
            <div key={category} className={cn(
              'bento-tile reveal-on-scroll flex flex-col overflow-hidden p-5 sm:p-6',
              category === 'frontend'
                ? 'md:col-span-2 md:row-span-2 lg:col-span-1'
                : 'md:col-span-3 lg:col-span-1',
            )}>
              <div className="mb-3 flex items-center justify-between rounded-base bg-tint px-3.5 py-3">
                <h3 className="t-h3">{t(`skills.${category}`)}</h3>
                <span className="font-mono text-xs font-semibold tabular-nums text-muted">
                  {list.length}
                </span>
              </div>
              <ul className={cn(
                'grid content-start gap-x-4',
                category === 'frontend' ? 'lg:grid-cols-2' : 'sm:grid-cols-2',
              )}>
                {list.map(skill => (
                  <li key={skill.name} className="flex items-center gap-2 border-b border-line px-1 py-2.5">
                    <span
                      className="h-5 w-5 flex-shrink-0 [&_svg]:h-full [&_svg]:w-full"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: getIcon(skill.name) }}
                    />
                    <span className="min-w-0 flex-1 text-sm font-semibold">{skill.name}</span>
                    <span
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="block h-1.5 w-12 shrink-0 overflow-hidden rounded-pill bg-soft lg:w-8 xl:w-12"
                    >
                      <span className="block h-full rounded-pill bg-main" style={{ width: `${skill.level}%` }} />
                    </span>
                    <span className="w-7 shrink-0 text-right font-mono text-xs tabular-nums text-muted">{skill.level}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
