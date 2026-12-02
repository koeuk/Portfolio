'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Section } from '@/components/ui/Section'
import { useData, type Skill } from '@/lib/data'
import { useSkillIcons } from '@/lib/skill-icons'

const categories: Skill['category'][] = ['frontend', 'backend', 'tools']

/** "See more" link used in home section headers. */
export function SeeMoreLink({ href }: { href: string }) {
  const { t } = useI18n()
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider underline decoration-main decoration-[3px] underline-offset-4 hover:bg-main hover:text-main-fg"
    >
      {t('skills.seeMore')}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  )
}

export function Skills() {
  const { skills } = useData()
  const { t } = useI18n()
  const { getIcon } = useSkillIcons()

  return (
    <Section
      id="skills"
      index="01"
      eyebrow={t('nav.skills')}
      title={t('skills.title')}
      description={t('skills.subtitle')}
      aside={<SeeMoreLink href="/skills" />}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map(category => {
          const list = skills.filter(skill => skill.category === category)
          return (
            <div key={category} className="neo reveal-on-scroll flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b-2 border-border/10 bg-soft px-5 py-4">
                <h3 className="t-h3">{t(`skills.${category}`)}</h3>
                <span className="font-mono text-xs font-semibold tabular-nums text-muted">
                  {String(list.length).padStart(2, '0')}
                </span>
              </div>
              <ul className="flex flex-col divide-y-2 divide-border/10">
                {list.map(skill => (
                  <li key={skill.name} className="flex items-center gap-3 px-5 py-3">
                    <span
                      className="h-6 w-6 flex-shrink-0 [&_svg]:h-full [&_svg]:w-full"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: getIcon(skill.name) }}
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{skill.name}</span>
                    <span
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="block h-3 w-20 flex-shrink-0 overflow-hidden rounded-[3px] border-2 border-border bg-bw sm:w-24"
                    >
                      <span className="block h-full bg-main" style={{ width: `${skill.level}%` }} />
                    </span>
                    <span className="w-9 text-right font-mono text-xs tabular-nums text-muted">{skill.level}%</span>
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
