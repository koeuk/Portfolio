'use client'

/**
 * Flowing background lines, adapted from https://21st.dev/@kokonutd/components/background-paths
 *
 * Lighter than the original so it never holds up the content above it: fewer lines, and only their position moves.
 * Uses `motion`, the current name of the framer-motion package.
 */

import { useId, useRef } from 'react'
import { domAnimation, LazyMotion, m, useInView, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

const PATHS_PER_SET = 14

function buildPaths(position: 1 | -1) {
  return Array.from({ length: PATHS_PER_SET }, (_, index) => {
    // Spreads fewer lines over the area the original's 36 cover
    const i = index * 2.6
    const x = i * 5 * position
    const y = i * 6
    return {
      id: index,
      d: `M-${380 - x} -${189 + y}C-${380 - x} -${189 + y} -${312 - x} ${216 - y} ${152 - x} ${343 - y}C${616 - x} ${470 - y} ${684 - x} ${875 - y} ${684 - x} ${875 - y}`,
      width: 0.5 + i * 0.02,
      opacity: 0.12 + i * 0.012,
      // Spread over 20 to 30 seconds so the lines never move in step
      duration: 20 + ((index * 7) % 10),
    }
  })
}

const pathSets = [buildPaths(1), buildPaths(-1)]

/**
 * Two mirrored sets of lines in the current text colour, filling the nearest positioned parent. Decorative.
 * Part of every line is always in view. They hold still off screen and for visitors who ask for reduced motion.
 */
export function FloatingPaths({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()
  const moving = inView && !reduceMotion
  const fade = `paths-fade-${useId().replace(/:/g, '')}`

  return (
    <LazyMotion features={domAnimation}>
      <div ref={ref} className={cn('pointer-events-none absolute inset-0 overflow-hidden [will-change:transform]', className)} aria-hidden="true">
        <svg className="h-full w-full" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice" fill="none">
          {/* The lines fade out themselves: a CSS mask over them would be redrawn on every frame */}
          <linearGradient id={fade} gradientUnits="userSpaceOnUse" x1="0" y1="215" x2="0" y2="300">
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          {pathSets.map((paths, set) =>
            paths.map(path => {
              const line = { d: path.d, stroke: `url(#${fade})`, strokeWidth: path.width, strokeOpacity: path.opacity }
              return moving ? (
                <m.path
                  key={`${set}-${path.id}`}
                  {...line}
                  initial={{ pathLength: 0.6, pathOffset: 0 }}
                  animate={{ pathLength: 0.6, pathOffset: [0, 0.4, 0] }}
                  transition={{ duration: path.duration, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <path key={`${set}-${path.id}`} {...line} />
              )
            }),
          )}
        </svg>
      </div>
    </LazyMotion>
  )
}
