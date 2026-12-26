'use client'

import type { MouseEvent } from 'react'
import { AudioLines, Music, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useMusic, useMusicProgress } from '@/components/providers/MusicProvider'
import { buttonClass } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { Tag } from '@/components/ui/Tag'
import { tracks, type Track } from '@/lib/tracks'
import { cn, formatTime } from '@/lib/utils'

const vibeTags = ['Khmer Hip-Hop', 'Lo-Fi', 'Focus', 'Chill', 'Indie']

/** The track's own colour behind white text (a solid swatch; the old design used a gradient). */
const swatch = (track: Track) => ({ background: track.colors[0], color: '#FFFFFF' })

/** Now playing card, playlist and vibe tags, for the site-wide player the header also controls. */
export function MusicContent() {
  const { audioRef, currentTrack, isPlaying, errorMessage, select, toggle, step } = useMusic()
  const { currentTime, duration } = useMusicProgress()

  const nowPlaying = currentTrack ?? tracks[0]
  const progressPercent = duration ? Math.min(100, (currentTime / duration) * 100) : 0

  const onSeek = (event: MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    audio.currentTime = Math.max(0, Math.min(duration, ratio * duration))
  }

  return (
    <div className="bento-grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start">
      <Section title="Now Playing" className="mb-0 sm:mb-0">
        <div className="bento-tile bg-tint p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-base" style={swatch(nowPlaying)}>
              <Music className="h-8 w-8" aria-hidden />
              {isPlaying && (
                <span
                  className="absolute -bottom-1.5 -right-1.5 h-4 w-4 rounded-full border-2 border-border bg-success"
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="t-h3 truncate">{nowPlaying.title}</p>
              {nowPlaying.artist && <p className="truncate text-sm text-muted">{nowPlaying.artist}</p>}
              {nowPlaying.album && <p className="mt-0.5 text-xs">{nowPlaying.album}</p>}
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-5">
            <div
              role="progressbar"
              aria-label="Playback position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressPercent)}
              onClick={onSeek}
              className="relative h-2.5 cursor-pointer overflow-hidden rounded-pill bg-bw"
            >
              <div className="absolute inset-y-0 left-0 bg-main" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-xs tabular-nums text-muted">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => step(-1)}
              className={buttonClass('neutral', 'h-10 w-10 px-0 py-0')}
              aria-label="Previous"
            >
              <SkipBack className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={toggle}
              disabled={!nowPlaying.audio}
              className={buttonClass('main', 'h-14 w-14 px-0 py-0')}
              aria-label="Play / pause"
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className={buttonClass('neutral', 'h-10 w-10 px-0 py-0')}
              aria-label="Next"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>

          {!currentTrack ? (
            <p className="t-label mt-5 text-center">Choose a track from the playlist</p>
          ) : !currentTrack.audio ? (
            <p className="t-label mt-5 text-center">No audio file linked yet for this track.</p>
          ) : (
            errorMessage && (
              <p className="mt-5 rounded-base border-2 border-border bg-main px-3 py-1.5 text-center text-xs font-semibold text-main-fg">
                {errorMessage}
              </p>
            )
          )}
        </div>
      </Section>

      <Section title="Playlist" className="mb-0 sm:mb-0 md:row-span-2">
        <ul className="flex flex-col gap-3">
          {tracks.map(track => {
            const current = track.id === currentTrack?.id
            const playing = current && isPlaying
            return (
              <li key={track.id}>
                <button
                  type="button"
                  onClick={() => select(track)}
                  aria-current={current ? 'true' : undefined}
                  className={cn(
                    'bento-tile neo-press group flex w-full items-center gap-3 p-3 text-left sm:px-4',
                    current && 'border-accent/40 bg-tint text-accent',
                  )}
                >
                  <span
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-base font-display text-sm font-bold"
                    style={swatch(track)}
                  >
                    {playing ? <AudioLines className="h-5 w-5" aria-label="Playing" /> : track.title.charAt(0)}
                  </span>
                  <span className="block min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-bold sm:text-base">{track.title}</span>
                    {track.artist && <span className="block truncate text-xs opacity-70 sm:text-sm">{track.artist}</span>}
                  </span>
                  <span className="font-mono text-xs tabular-nums">{track.duration}</span>
                  <span
                    className={cn('transition-opacity', playing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100')}
                    aria-hidden="true"
                  >
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="Vibe" className="mb-0 sm:mb-0">
        <div className="bento-tile flex flex-wrap gap-2 p-5">
          {vibeTags.map(tag => (
            <Tag key={tag} className="px-2.5 py-1 text-xs">{tag}</Tag>
          ))}
        </div>
      </Section>
    </div>
  )
}
