'use client'

import { useState } from 'react'
import { ProjectCard } from '@/components/home/ProjectCard'
import { useI18n } from '@/components/providers/I18nProvider'
import { FilterBar } from '@/components/ui/FilterBar'
import { PageHeader } from '@/components/ui/PageHeader'
import { useData } from '@/lib/data'

// Only projects from these years are listed, and each gets a filter tab.
const allowedYears = ['2026', '2025', '2024']
const ALL = 'All'

/** All personal projects, newest first (the order comes from lib/data), with a year filter. */
export function ExperienceList() {
  const { experiences } = useData()
  const { t } = useI18n()
  const [selectedYear, setSelectedYear] = useState(ALL)

  const listed = experiences.filter(experience => allowedYears.some(year => experience.period.includes(year)))
  const years = allowedYears.filter(year => listed.some(experience => experience.period.includes(year)))
  const shown = selectedYear === ALL ? listed : listed.filter(experience => experience.period.includes(selectedYear))

  return (
    <>
      <PageHeader
        backHref="/#personal-projects"
        eyebrow={`${String(listed.length).padStart(2, '0')} ${t('nav.personalProjects')}`}
        title={t('experience.title')}
        lead="A journey through my professional career and the technologies I've mastered along the way."
      />

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <FilterBar
          label="Filter by year"
          active={selectedYear}
          onChange={setSelectedYear}
          options={[ALL, ...years].map(year => ({ value: year, label: year === ALL ? 'All Experiences' : year }))}
        />
        <p className="t-label">
          {String(shown.length).padStart(2, '0')} / {String(listed.length).padStart(2, '0')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((experience, index) => (
          <ProjectCard key={experience.id} experience={experience} number={index + 1} maxTags={6} titleAs="h2" />
        ))}
      </div>
    </>
  )
}
