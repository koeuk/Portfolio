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
      <PageHeader backHref="/about-me/my-info" backLabel="Back to My Info" title="GitHub Profile" />

      <div className="neo neo-press reveal-on-scroll mb-16 overflow-hidden rounded-2xl border border-border/70 bg-bw shadow-sm">
        <img src="/images/github/profile.png" alt="GitHub Profile - koeuk kos" className="block w-full" />
      </div>

      <Section title="Contribution History">
        <div className="flex flex-col gap-8">
          {years.map(({ year, contributions, current }) => (
            <div key={year} className="neo neo-press reveal-on-scroll overflow-hidden rounded-2xl border border-border/70 bg-bw shadow-sm">
              <h3 className="flex items-center gap-3 border-b border-border/60 px-4 py-3 font-heading text-lg sm:px-6">
                <span
                  className={cn(
                    'rounded-full px-3 py-0.5 text-sm font-heading',
                    current ? 'bg-main text-white shadow-sm' : 'border border-border/60 bg-bg text-fg',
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

      <div className="neo neo-press reveal-on-scroll rounded-2xl border border-main/50 bg-gradient-to-br from-main/15 via-bw to-main/5 p-8 text-center text-fg shadow-md">
        <p className="text-lg text-muted">Total Contributions</p>
        <p className="mt-2 font-heading text-5xl text-main">2,861</p>
        <p className="mt-2 text-muted">Since 2023</p>
      </div>
    </Container>
  )
}
