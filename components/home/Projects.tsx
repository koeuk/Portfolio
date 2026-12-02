'use client'

import { ProjectCard } from '@/components/home/ProjectCard'
import { SeeMoreLink } from '@/components/home/Skills'
import { useI18n } from '@/components/providers/I18nProvider'
import { Section } from '@/components/ui/Section'
import { useData } from '@/lib/data'

/** Personal projects, newest first (the order comes from lib/data). */
export function Projects() {
  const { experiences } = useData()
  const { t } = useI18n()

  return (
    <Section
      id="personal-projects"
      index="02"
      eyebrow={t('nav.personalProjects')}
      title={t('experience.title')}
      aside={<SeeMoreLink href="/experience" />}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {experiences.slice(0, 8).map((experience, index) => (
          <ProjectCard key={experience.id} experience={experience} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}
