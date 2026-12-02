'use client'

import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { useData } from '@/lib/data'

export function Footer() {
  const { personalInfo } = useData()
  const { t } = useI18n()

  return (
    <footer className="border-t-2 border-border bg-bw">
      {/* Contact call-to-action */}
      <Container wide className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="t-label mb-4">{t('footer.ctaEyebrow')}</p>
            <h2 className="max-w-3xl font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              {t('footer.ctaTitle')}
            </h2>
            <a
              href={`mailto:${personalInfo.email}`}
              className="group mt-8 inline-flex items-center gap-2 font-mono text-base underline decoration-main decoration-[3px] underline-offset-[6px] hover:bg-main hover:text-main-fg sm:text-lg"
            >
              {personalInfo.email}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={`mailto:${personalInfo.email}`} variant="main">
              <Mail className="h-4 w-4" aria-hidden />
              {t('footer.email')}
            </Button>
            <Button href={personalInfo.telegram}>
              <Send className="h-4 w-4" aria-hidden />
              {t('footer.telegram')}
            </Button>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t-2 border-border/10">
        <Container wide className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-xs text-muted">
            <p className="text-fg">
              © {new Date().getFullYear()} {personalInfo.name}. {t('footer.rights')}
            </p>
            <p className="mt-1">{t('footer.built')}</p>
          </div>
          <SocialLinks />
        </Container>
      </div>
    </footer>
  )
}
