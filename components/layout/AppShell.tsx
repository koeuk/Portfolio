'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { BackToTop } from '@/components/layout/BackToTop'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollReveal } from '@/components/layout/ScrollReveal'

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen flex-col">
      <div className="page-bg" aria-hidden>
        <div className="page-bg__grid" />
        <div className="page-bg__glow page-bg__glow--a" />
        <div className="page-bg__glow page-bg__glow--b" />
        <div className="page-bg__glow page-bg__glow--c" />
      </div>
      <Navbar />
      {/* Keyed per route so the entrance animation replays on navigation */}
      <main key={pathname} className="flex-1 pb-24 pt-12 sm:pt-16">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <ScrollReveal />
    </div>
  )
}
