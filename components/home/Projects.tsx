'use client'

import { ArrowUpRight } from 'lucide-react'
import { ProjectCard } from '@/components/home/ProjectCard'
import { useI18n } from '@/components/providers/I18nProvider'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { useData } from '@/lib/data'

export function Projects() {
  const { experiences } = useData()
  const { t } = useI18n()

  return (
    <Section
      id="personal-projects"
      title={t('projects.selected')}
      aside={
        <Button href="/experience">
          {t('projects.all')}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Button>
      }
    >
      <div className="bento-grid project-grid">
        {experiences.slice(0, 8).map(experience => (
          <ProjectCard key={experience.id} experience={experience} />
        ))}
      </div>
    </Section>
  )
}
