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
const VIDEO_RATIO = 16 / 9
const MIN_WIDTH = 160
const MAX_WIDTH = 640
// How far the picture may drift from the sound, in seconds, before it is moved back in time
const MAX_DRIFT = 0.4

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-KEY_STEP, 0],
  ArrowRight: [KEY_STEP, 0],
  ArrowUp: [0, -KEY_STEP],
  ArrowDown: [0, KEY_STEP],
}

// Which way each corner pulls: -1 is left or up, 1 is right or down
const corners = [
  { x: -1, y: -1, className: 'left-0 top-0 h-7 w-7 cursor-nwse-resize', mark: 'left-1.5 top-1.5 rounded-tl border-l-2 border-t-2 border-white' },
  { x: 1, y: -1, className: 'right-0 top-0 h-7 w-7 cursor-nesw-resize', mark: 'right-1.5 top-1.5 rounded-tr border-r-2 border-t-2 border-white' },
  { x: -1, y: 1, className: 'bottom-0 left-0 h-4 w-4 cursor-nesw-resize', mark: 'bottom-1 left-1 rounded-bl border-b-2 border-l-2 border-muted' },
  { x: 1, y: 1, className: 'bottom-0 right-0 h-4 w-4 cursor-nwse-resize', mark: 'bottom-1 right-1 rounded-br border-b-2 border-r-2 border-muted' },
]

type Grab =
  | { kind: 'move'; x: number; y: number }
  | { kind: 'resize'; x: number; y: number; cornerX: number; cornerY: number; rect: DOMRect }

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

/** Lets an element be dragged anywhere inside the window and resized from its corners, by pointer or keyboard. */
function useMoveAndResize() {
  const ref = useRef<HTMLDivElement>(null)
  const offset = useRef({ x: 0, y: 0 })
  const width = useRef<number | null>(null)
  const grab = useRef<Grab | null>(null)

  // Written straight to the element: a render for every pointer move would make the drag lag
  const moveTo = useCallback((x: number, y: number) => {
    const element = ref.current
    if (!element?.offsetWidth) return
    const rect = element.getBoundingClientRect()
    const left = rect.left - offset.current.x
    const top = rect.top - offset.current.y
    offset.current = {
      x: clamp(x, EDGE - left, document.documentElement.clientWidth - EDGE - rect.width - left),
      y: clamp(y, TOP_EDGE - top, window.innerHeight - EDGE - rect.height - top),
    }
    element.style.transform = `translate(${offset.current.x}px, ${offset.current.y}px)`
  }, [])

  /** Sets the width, up to the given room, and keeps the corner opposite the pulled one where it was. */
  const resizeTo = useCallback(
    (wanted: number, from: DOMRect, cornerX: number, cornerY: number, roomX: number, roomY: number) => {
      const element = ref.current
      if (!element) return
      // The bar under the video keeps its height, so only the rest follows the video's shape
      const bar = from.height - from.width / VIDEO_RATIO
      const max = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, roomX, (roomY - bar) * VIDEO_RATIO))
      width.current = clamp(wanted, MIN_WIDTH, max)
      element.style.width = `${width.current}px`
      const rect = element.getBoundingClientRect()
      const left = cornerX > 0 ? from.left : from.right - rect.width
      const top = cornerY > 0 ? from.top : from.bottom - rect.height
      moveTo(offset.current.x + left - rect.left, offset.current.y + top - rect.top)
    },
    [moveTo],
  )

  /** Resizes without a corner being pulled, using all the room in the window. */
  const resizeFreely = useCallback(
    (wanted: number) => {
      const element = ref.current
      if (!element?.offsetWidth) return
      const roomX = document.documentElement.clientWidth - EDGE * 2
      resizeTo(wanted, element.getBoundingClientRect(), 1, 1, roomX, window.innerHeight - TOP_EDGE - EDGE)
    },
    [resizeTo],
  )

  const keepInside = useCallback(() => {
    const element = ref.current
    const { x, y } = offset.current
    if (!element || (!x && !y && width.current === null)) return
    // A reopened card is a new element, so it gets its last place and size back before it is measured
    element.style.transform = `translate(${x}px, ${y}px)`
    if (width.current === null) {
      moveTo(x, y)
    } else {
      element.style.width = `${width.current}px`
      resizeFreely(width.current)
    }
  }, [moveTo, resizeFreely])

  useEffect(() => {
    window.addEventListener('resize', keepInside)
    return () => window.removeEventListener('resize', keepInside)
  }, [keepInside])

  const release = () => {
    grab.current = null
  }

  const handlers = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      const target = event.target as Element
      if (event.button !== 0 || !event.isPrimary) return
      const corner = target.closest<HTMLElement>('[data-corner]')
      if (corner) {
        corner.setPointerCapture(event.pointerId)
        const { x: cornerX, y: cornerY } = corners[Number(corner.dataset.corner)]
        const rect = event.currentTarget.getBoundingClientRect()
        grab.current = { kind: 'resize', x: event.clientX, y: event.clientY, cornerX, cornerY, rect }
      } else if (!target.closest('button:not([data-drag])')) {
        event.currentTarget.setPointerCapture(event.pointerId)
        grab.current = { kind: 'move', x: event.clientX - offset.current.x, y: event.clientY - offset.current.y }
      }
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const held = grab.current
      if (!held || !event.isPrimary) return
      if (held.kind === 'move') {
        moveTo(event.clientX - held.x, event.clientY - held.y)
        return
      }
      const { rect, cornerX, cornerY } = held
      const byX = (event.clientX - held.x) * cornerX
      const byY = (event.clientY - held.y) * cornerY * VIDEO_RATIO
      resizeTo(
        rect.width + (Math.abs(byX) > Math.abs(byY) ? byX : byY),
        rect,
        cornerX,
        cornerY,
        cornerX > 0 ? document.documentElement.clientWidth - EDGE - rect.left : rect.right - EDGE,
        cornerY > 0 ? window.innerHeight - EDGE - rect.top : rect.bottom - TOP_EDGE,
      )
    },
    onPointerUp: release,
    onPointerCancel: release,
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const arrow = arrows[event.key]
    const grow = event.key === '+' || event.key === '=' ? 1 : event.key === '-' ? -1 : 0
    // Ctrl or Cmd with + and - is the browser's own zoom
    if ((!arrow && !grow) || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    if (arrow) moveTo(offset.current.x + arrow[0], offset.current.y + arrow[1])
    else if (ref.current) resizeFreely(ref.current.offsetWidth + grow * KEY_STEP)
  }

  return { ref, handlers, onKeyDown, keepInside }
}

/**
 * The current song's video in a small card that visitors can move, resize or close. The video is silent and follows the
 * site's audio player. Before the first play it is a still picture at the top of the home page on wide screens.
 */
export function VideoCard() {
  const { t } = useI18n()
  const { audioRef, currentTrack, isPlaying, toggle, videoOpen, closeVideo } = useMusic()
  const { ref, handlers, onKeyDown, keepInside } = useMoveAndResize()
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
      <div className="flex items-center gap-1 px-2.5 py-1">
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
      {/* Keyboard users resize with + and - on the move button instead */}
      {corners.map((corner, index) => (
        <span key={index} data-corner={index} aria-hidden="true" className={cn('absolute', corner.className)}>
          <span className={cn('absolute h-2 w-2 opacity-80', corner.mark)} />
        </span>
      ))}
    </div>
  )
}
