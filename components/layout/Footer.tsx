'use client'

import { ArrowUpRight, Send } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useI18n } from '@/components/providers/I18nProvider'
import { useData } from '@/lib/data'

export function Footer() {
  const { personalInfo } = useData()
  const { t } = useI18n()

  return (
    <footer id="contact" className="site-footer border-t border-line pt-8 sm:pt-12">
      <Container wide>
        <div className="bento-grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="bento-tile reveal-on-scroll flex flex-col items-start justify-between gap-6 p-6 sm:p-9 lg:p-11">
            <h2 className="t-h2 max-w-xl">{t('footer.ctaTitle')}</h2>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold text-accent underline-offset-4 hover:underline sm:text-base"
            >
              {personalInfo.email}
              <ArrowUpRight className="h-[18px] w-[18px] shrink-0" aria-hidden />
            </a>
          </div>
          <div className="bento-tile reveal-on-scroll flex flex-col justify-between gap-6 bg-soft p-6 sm:p-8">
            <div className="flex flex-wrap gap-2.5">
              <Button href={personalInfo.telegram}>
                <Send className="h-4 w-4" aria-hidden />
                {t('footer.telegram')}
              </Button>
            </div>
            <SocialLinks />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-line py-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} {personalInfo.name}. {t('footer.rights')}</p>
          <p>{t('footer.built')}</p>
        </div>
      </Container>
    </footer>
  )
}
