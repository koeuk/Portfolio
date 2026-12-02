'use client'

import { Accordion } from '@/components/ui/Accordion'

export interface Feature {
  icon: string
  title: string
  description: string
}

/** A project's features as an FAQ-style accordion. */
export function FeatureAccordion({ features }: { features: Feature[] }) {
  return (
    <Accordion
      items={features.map(feature => ({
        id: feature.title,
        icon: feature.icon,
        title: feature.title,
        content: <p className="leading-relaxed text-fg/80">{feature.description}</p>,
      }))}
    />
  )
}
