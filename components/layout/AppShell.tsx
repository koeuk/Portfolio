'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { BackToTop } from '@/components/layout/BackToTop'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollReveal } from '@/components/layout/ScrollReveal'
import { VideoCard } from '@/components/layout/VideoCard'
import { cn } from '@/lib/utils'

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {/* Keyed per route so the entrance animation replays on navigation */}
      <main key={pathname} className={cn('flex-1', !isHome && 'pb-16 pt-5 sm:pb-24 sm:pt-10')}>
        {children}
      </main>
      <Footer />
      <BackToTop />
      <VideoCard />
      <ScrollReveal />
    </div>
  )
}
