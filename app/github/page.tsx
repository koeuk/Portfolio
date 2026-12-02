import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'GitHub Profile | Koeuk Dev',
  description: 'GitHub profile and contribution history of Koeuk KOS since 2023.',
}

// Newest first; the current year is highlighted.
const years = [
  { year: '2026', contributions: '1,411', current: true },
  { year: '2025', contributions: '989', current: false },
  { year: '2024', contributions: '421', current: false },
  { year: '2023', contributions: '40', current: false },
]

export default function GitHubPage() {
  return (
    <Container wide>
      <PageHeader backHref="/about-me/my-info" backLabel="Back to My Info" eyebrow="github.com/koeuk" title="GitHub Profile" />

      <div className="neo reveal-on-scroll mb-20 overflow-hidden">
        <img src="/images/github/profile.png" alt="GitHub Profile - koeuk kos" className="block w-full" />
      </div>

      <Section index="01" eyebrow="Since 2023" title="Contribution History">
        <div className="flex flex-col gap-8">
          {years.map(({ year, contributions, current }) => (
            <div key={year} className="neo reveal-on-scroll overflow-hidden">
              <h3 className="flex items-center gap-3 border-b-2 border-border/10 bg-soft px-4 py-3 font-display text-base font-bold sm:px-6 sm:text-lg">
                <span
                  className={cn(
                    'rounded-base border-2 border-border px-2 py-0.5 font-mono text-xs font-semibold',
                    current ? 'bg-main text-main-fg' : 'bg-bw text-fg',
                  )}
                >
                  {year}
                </span>
                {contributions} contributions
              </h3>
              <img
                src={`/images/github/contributions-${year}.png`}
                alt={`GitHub Contributions ${year}`}
                className="block w-full"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </Section>

      <div className="neo reveal-on-scroll flex flex-col items-start justify-between gap-6 bg-main p-8 text-main-fg shadow-brutal-lg sm:flex-row sm:items-end sm:p-10">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">Total Contributions</p>
          <p className="mt-3 font-display text-6xl font-bold tracking-tight sm:text-7xl">2,861</p>
        </div>
        <p className="rounded-base border-2 border-border bg-bw px-3 py-1.5 font-mono text-xs font-semibold uppercase text-fg">Since 2023</p>
      </div>
    </Container>
  )
}
