'use client'

import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { Accordion } from '@/components/ui/Accordion'
import { Button, buttonClass } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Gallery } from '@/components/ui/Gallery'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Tag } from '@/components/ui/Tag'
import { useData } from '@/lib/data'

const impactPoints = [
  'Developed key user-facing features and modular components.',
  'Optimized application performance and responsiveness.',
  'Collaborated in a cross-functional team using Agile methodologies.',
]

const keyDifferenceColumns = ['feature', 'web', 'admin'] as const

// "/images/experience/1/manage-users.png" → "manage users"
const screenshotName = (src: string) =>
  (src.split('/').pop() ?? src).replace(/\.[a-z]+$/i, '').replace(/[-_]+/g, ' ')

function GitHubIcon() {
  const path = useData().socials.find(social => social.ariaLabel === 'GitHub')?.path
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

/** One personal project: links, demo account, screenshots and the write-up. */
export function ExperienceDetail({ id }: { id: string }) {
  const { experiences } = useData()
  const { t } = useI18n()
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const experience = experiences.find(item => item.id === id)
  if (!experience) return null

  const role = t(`experience.${id}.role`)
  const images = (experience.images ?? []).map(src => ({ src, alt: `${role}: ${screenshotName(src)}` }))
  const demoFields = experience.demoLogin
    ? [
        { key: 'email', value: experience.demoLogin.email },
        { key: 'password', value: experience.demoLogin.password },
      ]
    : []

  const copyDemo = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(key)
      setTimeout(() => setCopiedField(current => (current === key ? null : current)), 1500)
    } catch {
      // Clipboard unavailable (e.g. insecure context); the value is still visible to copy by hand.
    }
  }

  return (
    <Container wide className="[&>*:last-child]:mb-0">
      <PageHeader
        backHref="/#personal-projects"
        title={role}
        subtitle={t(`experience.${id}.company`)}
        actions={
          <>
            <span className="neo-chip px-3 py-2 text-xs">
              {experience.period}
            </span>
            {experience.githubUrl && (
              <Button href={experience.githubUrl} variant="main">
                <GitHubIcon />
                GitHub
              </Button>
            )}
            {experience.liveUrl && (
              <Button href={experience.liveUrl} variant="main">
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </Button>
            )}
            {experience.liveLinks?.map(link => (
              <Button key={link.url} href={link.url} variant="main">
                <ExternalLink className="h-4 w-4" />
                {link.label}
              </Button>
            ))}
            {experience.repos?.map(repo => (
              <Button key={repo.url} href={repo.url}>
                <GitHubIcon />
                {repo.label}
              </Button>
            ))}
          </>
        }
      />

      {experience.demoLogin && (
        <Card as="section" press={false} className="mb-5 bg-tint sm:mb-8" aria-labelledby="demo-account">
          <h2 id="demo-account" className="t-h3">
            {t('experience.demo.title')}
          </h2>
          <p className="mt-2 leading-relaxed text-fg/80">{t('experience.demo.note')}</p>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row">
            {demoFields.map(field => (
              <div
                key={field.key}
                className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 rounded-base border border-line bg-bw px-3 py-3 sm:px-4"
              >
                <div className="min-w-0">
                  <p className="t-label">{t(`experience.demo.${field.key}`)}</p>
                  <p className="break-all font-mono text-sm">{field.value}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyDemo(field.key, field.value)}
                  className={buttonClass('neutral', 'flex-shrink-0 px-3 py-1 text-xs sm:text-sm')}
                >
                  {copiedField === field.key ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedField === field.key ? t('experience.demo.copied') : t('experience.demo.copy')}
                </button>
              </div>
            ))}
          </div>

          {experience.liveUrl && (
            <Button href={experience.liveUrl} variant="main" className="mt-5">
              <ExternalLink className="h-4 w-4" />
              {t('experience.demo.open')}
            </Button>
          )}
        </Card>
      )}

      {images.length > 0 && (
        <section className="mb-5 sm:mb-8" aria-label="Screenshots">
          <Gallery images={images} />
        </section>
      )}

      <div className="bento-grid mb-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="bento-tile p-6 sm:p-8 lg:row-span-2">
          <h2 className="t-h3">Role &amp; Responsibility</h2>
          <p className="t-lead mt-4 max-w-3xl">{t(`experience.${id}.description`)}</p>
        </section>

        <section className="bento-tile p-6 sm:p-8">
          <h2 className="t-h3">Impact &amp; Achievements</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
            {impactPoints.map(point => <li key={point}>{point}</li>)}
          </ul>
        </section>

        <section className="bento-tile bg-tint p-6 sm:p-8">
          <h2 className="t-h3">Tech Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {experience.technologies.map(technology => (
              <li key={technology}><Tag className="bg-bw">{technology}</Tag></li>
            ))}
          </ul>
        </section>
      </div>

      {experience.categories?.map(section => (
        <Section key={section.id} title={t(`experience.${id}.${section.id}.title`)}>
          <Accordion
            items={section.items.map(category => ({
              id: category.id,
              title: t(`experience.${id}.${section.id}.${category.id}.label`),
              content: (
                <>
                  {category.subheading && (
                    <p className="text-sm font-semibold leading-relaxed text-muted sm:text-base">{category.subheading}</p>
                  )}
                  <ul
                    className={`list-disc space-y-2 pl-5 leading-relaxed text-fg/85 marker:text-fg ${category.subheading ? 'mt-4' : ''}`}
                  >
                    {category.points.map(point => (
                      <li key={point}>{t(`experience.${id}.${section.id}.${category.id}.${point}`)}</li>
                    ))}
                  </ul>
                  {category.technologies && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.technologies.map(technology => (
                        <Tag key={technology}>{technology}</Tag>
                      ))}
                    </div>
                  )}
                </>
              ),
            }))}
          />
        </Section>
      ))}

      {experience.keyDifferences && (
        <Section title={t(`experience.${id}.key_differences.title`)}>
          <div className="neo overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b-2 border-border/10 bg-main text-main-fg">
                  {keyDifferenceColumns.map(column => (
                    <th
                      key={column}
                      scope="col"
                      className="px-4 py-3 font-display font-bold [&:not(:first-child)]:border-l-2 border-border/10"
                    >
                      {t(`experience.${id}.key_differences.${column}.title`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {experience.keyDifferences.map(row => (
                  <tr key={row.id} className="border-b-2 border-border/15 last:border-b-0 transition-colors hover:bg-soft">
                    {keyDifferenceColumns.map(column =>
                      column === 'feature' ? (
                        <th key={column} scope="row" className="px-4 py-3 align-top font-semibold">
                          {t(`experience.${id}.key_differences.${row.id}.feature`)}
                        </th>
                      ) : (
                        <td key={column} className="border-l-2 border-border/15 px-4 py-3 align-top leading-relaxed">
                          {t(`experience.${id}.key_differences.${row.id}.${column}`)}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}
    </Container>
  )
}
