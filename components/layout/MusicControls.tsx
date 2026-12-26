'use client'

import type { CSSProperties } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'
import { useMusic, useMusicProgress, useMusicVolume } from '@/components/providers/MusicProvider'
import { playableTracks, type Track } from '@/lib/tracks'
import { cn, formatTime } from '@/lib/utils'

const buttonClass = 'h-9 w-9 items-center justify-center rounded-full transition-colors'
const quietClass = 'text-fg hover:bg-tint hover:text-accent'

const describe = (track: Track) => [track.title, track.artist].filter(Boolean).join(' – ')

/** Back, play and next. `playOnlyOnPhones` leaves just the play button where the bar is too narrow for all three. */
export function MusicControls({ playOnlyOnPhones = false, className }: { playOnlyOnPhones?: boolean; className?: string }) {
  const { t } = useI18n()
  const { currentTrack, isPlaying, errorMessage, toggle, step } = useMusic()

  if (!playableTracks.length) return null

  const sideClass = cn(buttonClass, quietClass, playOnlyOnPhones ? 'hidden sm:flex' : 'flex')
  const track = currentTrack?.audio ? currentTrack : playableTracks[0]

  return (
    <div
      role="group"
      aria-label={t('music.player')}
      title={errorMessage || describe(track)}
      className={cn('flex h-10 shrink-0 items-center rounded-full border border-line bg-bw p-px', className)}
    >
      <button type="button" onClick={() => step(-1)} aria-label={t('music.previous')} className={sideClass}>
        <SkipBack className="h-4 w-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${t(isPlaying ? 'music.pause' : 'music.play')}: ${describe(track)}`}
        className={cn(buttonClass, 'flex', isPlaying ? 'bg-main text-main-fg' : quietClass)}
      >
        {isPlaying ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4 translate-x-px" aria-hidden />}
      </button>
      <button type="button" onClick={() => step(1)} aria-label={t('music.next')} className={sideClass}>
        <SkipForward className="h-4 w-4" aria-hidden />
      </button>
    </div>
  )
}

const fill = (ratio: number) => ({ '--range-fill': `${Math.min(1, ratio) * 100}%` }) as CSSProperties

/** Sliders for the song position and the volume. */
export function MusicSliders({ className }: { className?: string }) {
  const { t } = useI18n()
  const { currentTime, duration, seek } = useMusicProgress()
  const { volume, muted, setVolume, toggleMute } = useMusicVolume()

  return (
    <div className={cn('flex items-center gap-2 font-mono text-xs tabular-nums text-muted', className)}>
      <span>{formatTime(currentTime)}</span>
      <input
        type="range"
        min={0}
        max={duration || 1}
        step={0.1}
        value={duration ? currentTime : 0}
        disabled={!duration}
        onChange={event => seek(event.currentTarget.valueAsNumber)}
        aria-label={t('music.position')}
        aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
        className="range min-w-0 flex-1"
        style={fill(duration ? currentTime / duration : 0)}
      />
      <span>{formatTime(duration)}</span>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={t('music.mute')}
        aria-pressed={muted}
        className="flex h-7 w-7 shrink-0 items-center justify-center transition-colors hover:bg-tint hover:text-accent"
      >
        {muted ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={event => setVolume(event.currentTarget.valueAsNumber)}
        aria-label={t('music.volume')}
        aria-valuetext={`${Math.round(volume * 100)}%`}
        className="range w-14 shrink-0"
        style={fill(volume)}
      />
    </div>
  )
}

/** The current song, all three buttons and the sliders, for the phone and tablet menu. */
export function MusicMenuRow({ className }: { className?: string }) {
  const { currentTrack } = useMusic()
  const track = currentTrack?.audio ? currentTrack : playableTracks[0]

  if (!track) return null

  return (
    <div className={cn('py-1.5 pl-4 pr-1.5', className)}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{track.title}</p>
          {track.artist && <p className="truncate text-xs text-muted">{track.artist}</p>}
        </div>
        <MusicControls />
      </div>
      {currentTrack?.audio && <MusicSliders className="mt-2 pr-2.5" />}
    </div>
  )
}
