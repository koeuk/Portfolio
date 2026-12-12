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
    <footer id="contact">
      <Container wide>
        <div className="bento-grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="contact-tile flex min-w-0 flex-col items-start justify-between gap-7 rounded-card p-6 text-white sm:p-9 lg:p-11">
            <div>
              <p className="t-label mb-3 text-[#dae1ff]">{t('footer.ctaEyebrow')}</p>
              <h2 className="t-h2 max-w-xl">{t('footer.ctaTitle')}</h2>
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex max-w-full items-center gap-2 break-all font-mono text-sm underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white sm:text-base"
            >
              {personalInfo.email}
              <ArrowUpRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
            </a>
          </div>
          <div className="bento-tile flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2.5">
              <Button href={`mailto:${personalInfo.email}`} variant="main">
                <Mail className="h-4 w-4" aria-hidden />
                {t('footer.email')}
              </Button>
              <Button href={personalInfo.telegram}>
                <Send className="h-4 w-4" aria-hidden />
                {t('footer.telegram')}
              </Button>
            </div>
            <SocialLinks />
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-5 gap-y-2 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {personalInfo.name}. {t('footer.rights')}</p>
          <p>{t('footer.built')}</p>
        </div>
      </Container>
    </footer>
  )
}
