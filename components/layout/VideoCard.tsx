'use client'

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { usePathname } from 'next/navigation'
import { GripVertical, Play, X } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { useMusic } from '@/components/providers/MusicProvider'
import { playableTracks } from '@/lib/tracks'
import { cn } from '@/lib/utils'

const EDGE = 8
// Clears the sticky header, which the card slides under
const TOP_EDGE = 84
const KEY_STEP = 24
// How far the picture may drift from the sound, in seconds, before it is moved back in time
const MAX_DRIFT = 0.4

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-KEY_STEP, 0],
  ArrowRight: [KEY_STEP, 0],
  ArrowUp: [0, -KEY_STEP],
  ArrowDown: [0, KEY_STEP],
}

/** Lets an element be dragged, or moved with the arrow keys, anywhere inside the window. */
function useDrag() {
  const ref = useRef<HTMLDivElement>(null)
  const offset = useRef({ x: 0, y: 0 })
  const grab = useRef<{ x: number; y: number } | null>(null)

  // Written straight to the element: a render for every pointer move would make the drag lag
  const moveTo = useCallback((x: number, y: number) => {
    const element = ref.current
    if (!element?.offsetWidth) return
    const rect = element.getBoundingClientRect()
    const left = rect.left - offset.current.x
    const top = rect.top - offset.current.y
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
    offset.current = {
      x: clamp(x, EDGE - left, document.documentElement.clientWidth - EDGE - rect.width - left),
      y: clamp(y, TOP_EDGE - top, window.innerHeight - EDGE - rect.height - top),
    }
    element.style.transform = `translate(${offset.current.x}px, ${offset.current.y}px)`
  }, [])

  const keepInside = useCallback(() => {
    const { x, y } = offset.current
    if (!ref.current || (!x && !y)) return
    // A reopened card is a new element, so it gets its last position back before it is measured
    ref.current.style.transform = `translate(${x}px, ${y}px)`
    moveTo(x, y)
  }, [moveTo])

  useEffect(() => {
    window.addEventListener('resize', keepInside)
    return () => window.removeEventListener('resize', keepInside)
  }, [keepInside])

  const release = () => {
    grab.current = null
  }

  const handlers = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0 || (event.target as Element).closest('button:not([data-drag])')) return
      event.currentTarget.setPointerCapture(event.pointerId)
      grab.current = { x: event.clientX - offset.current.x, y: event.clientY - offset.current.y }
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      if (grab.current) moveTo(event.clientX - grab.current.x, event.clientY - grab.current.y)
    },
    onPointerUp: release,
    onPointerCancel: release,
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const arrow = arrows[event.key]
    if (!arrow) return
    event.preventDefault()
    moveTo(offset.current.x + arrow[0], offset.current.y + arrow[1])
  }

  return { ref, handlers, onKeyDown, keepInside }
}

/**
 * The current song's video in a small card that visitors can move or close. The video is silent and follows the
 * site's audio player. Before the first play it is a still picture at the top of the home page on wide screens.
 */
export function VideoCard() {
  const { t } = useI18n()
  const { audioRef, currentTrack, isPlaying, toggle, videoOpen, closeVideo } = useMusic()
  const { ref, handlers, onKeyDown, keepInside } = useDrag()
  const videoRef = useRef<HTMLVideoElement>(null)
  const isHome = usePathname() === '/'

  const started = currentTrack !== null
  const track = started ? currentTrack : playableTracks[0]
  const clip = track?.clip
  const visible = Boolean(clip) && videoOpen && (started || isHome)

  // The card changes from scrolling with the page to staying in the window once music starts
  useEffect(keepInside, [keepInside, started, visible])

  useEffect(() => {
    const audio = audioRef.current
    const video = videoRef.current
    if (!audio || !video || !visible) return

    const follow = () => {
      if (!video.seeking && Math.abs(video.currentTime - audio.currentTime) > MAX_DRIFT) video.currentTime = audio.currentTime
    }
    if (!isPlaying) {
      video.pause()
      return
    }
    follow()
    // Interrupted when the visitor skips quickly; the next song starts its own
    video.play().catch(() => {})
    audio.addEventListener('timeupdate', follow)
    return () => audio.removeEventListener('timeupdate', follow)
  }, [audioRef, clip, isPlaying, visible])

  if (!visible || !track) return null

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`${t('music.video')}: ${track.title}`}
      {...handlers}
      className={cn(
        'z-40 w-48 cursor-grab touch-none select-none overflow-hidden rounded-card bg-bw shadow-brutal active:cursor-grabbing',
        'lg:bottom-auto lg:left-auto lg:right-4 lg:top-[calc(var(--desktop-header-height)+1.25rem)]',
        started ? 'fixed bottom-4 left-4' : 'absolute hidden lg:block',
        // Below the header's time and volume bar, where the window is too narrow to sit beside it
        started && 'lg:[@media(max-width:1699px)]:top-[calc(var(--desktop-header-height)+4rem)]',
      )}
    >
      <div className="relative aspect-video bg-soft">
        <video
          ref={videoRef}
          key={clip}
          src={`${clip}.mp4`}
          poster={`${clip}.webp`}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none h-full w-full object-cover"
        />
        {!isPlaying && (
          <button
            type="button"
            onClick={toggle}
            aria-label={`${t('music.play')}: ${track.title}`}
            className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-main text-main-fg"
          >
            <Play className="h-4 w-4 translate-x-px" aria-hidden />
          </button>
        )}
      </div>
      <div className="flex items-center gap-1 p-1">
        <button
          type="button"
          data-drag
          onKeyDown={onKeyDown}
          aria-label={t('music.moveVideo')}
          title={t('music.moveVideo')}
          className="flex h-7 w-6 shrink-0 cursor-[inherit] items-center justify-center text-muted"
        >
          <GripVertical className="h-4 w-4" aria-hidden />
        </button>
        <p className="min-w-0 flex-1 truncate text-xs font-semibold leading-relaxed">{track.title}</p>
        <button
          type="button"
          onClick={closeVideo}
          aria-label={t('music.closeVideo')}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-tint hover:text-accent"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  )
}
