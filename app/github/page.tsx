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
      <PageHeader
        backHref="/about-me/my-info"
        backLabel="Back to My Info"
        eyebrow="github.com/koeuk"
        title="GitHub Profile"
        media={
          <div className="contact-tile flex flex-col items-start justify-center rounded-card p-6 text-white sm:p-8">
            <p className="t-label text-[#dae1ff]">Total contributions since 2023</p>
            <p className="mt-2 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">2,861</p>
          </div>
        }
      />

      <div className="bento-tile mb-14 overflow-hidden p-2.5 sm:p-4">
        <img src="/images/github/profile.png" alt="GitHub Profile - koeuk kos" className="block w-full rounded-base" />
      </div>

      <Section title="Contribution History" className="mb-0 sm:mb-0">
        <div className="bento-grid lg:grid-cols-2">
          {years.map(({ year, contributions, current }) => (
            <div key={year} className="bento-tile overflow-hidden p-2.5 sm:p-3">
              <h3 className="flex flex-wrap items-center gap-3 px-2.5 pb-3 pt-1.5 font-display text-base font-bold sm:text-lg">
                <span
                  className={cn(
                    'rounded-pill px-2.5 py-1 font-mono text-xs font-semibold',
                    current ? 'bg-main text-main-fg' : 'bg-soft text-fg',
                  )}
                >
                  {year}
                </span>
                {contributions} contributions
              </h3>
              <img
                src={`/images/github/contributions-${year}.png`}
                alt={`GitHub Contributions ${year}`}
                className="block w-full rounded-base"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </Section>
    </Container>
  )
}
