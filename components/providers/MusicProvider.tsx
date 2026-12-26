'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { playableTracks, tracks, type Track } from '@/lib/tracks'

interface MusicContextValue {
  audioRef: RefObject<HTMLAudioElement | null>
  /** The chosen track, or null until the visitor picks one */
  currentTrack: Track | null
  isPlaying: boolean
  errorMessage: string
  /** Plays a track, or pauses and resumes it when it is already the current one */
  select: (track: Track) => void
  toggle: () => void
  /** Moves to the next (1) or previous (-1) track that has an audio file */
  step: (direction: 1 | -1) => void
  /** Whether the visitor wants the video card; closing it lasts until they press play again */
  videoOpen: boolean
  closeVideo: () => void
}

const MusicContext = createContext<MusicContextValue | null>(null)

/** One player for the whole site, above the pages so music keeps playing while visitors move between them. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const currentRef = useRef<Track | null>(null)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [videoOpen, setVideoOpen] = useState(true)

  const select = useCallback((track: Track) => {
    const audio = audioRef.current
    if (!audio) return
    const switching = currentRef.current?.id !== track.id
    currentRef.current = track
    setCurrentTrack(track)
    setErrorMessage('')

    if (!track.audio) {
      // No file for this track: make sure the previous one stops.
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      return
    }
    if (!switching && !audio.paused) {
      audio.pause()
      return
    }
    // Setting src again also retries a file that failed to load
    if (switching || audio.error) audio.src = track.audio
    audio.play().catch((error: DOMException) => {
      if (error.name === 'NotAllowedError') setErrorMessage('Browser blocked playback. Tap play again.')
      // Load failures are reported by onError; skipping quickly to another track is not a failure
    })
  }, [])

  // Music starts when the site opens. Most browsers refuse sound before the visitor does something on the page, so then
  // it starts at their first click, tap or key press instead.
  useEffect(() => {
    const audio = audioRef.current
    const first = playableTracks[0]
    if (!audio || !first?.audio || currentRef.current) return

    const stopWaiting = () => {
      window.removeEventListener('click', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
    const onGesture = (event: Event) => {
      // Runs after the page's own buttons: if one of them already chose a song, that choice stands
      if (currentRef.current) {
        stopWaiting()
        return
      }
      // Enter or Space on a button or link also clicks it, and that click is handled on its own
      if (event.type === 'keydown' && (event.target as Element).closest?.('button, a')) return
      audio.play().catch(() => {})
    }

    audio.src = first.audio
    window.addEventListener('click', onGesture)
    window.addEventListener('keydown', onGesture)
    audio.addEventListener('play', stopWaiting, { once: true })
    // Refused: the listeners above are waiting for the visitor
    audio.play().catch(() => {})

    return () => {
      stopWaiting()
      audio.removeEventListener('play', stopWaiting)
    }
  }, [])

  const closeVideo = useCallback(() => setVideoOpen(false), [])

  const toggle = useCallback(() => {
    const current = currentRef.current
    if (audioRef.current?.paused) setVideoOpen(true)
    select(current?.audio ? current : playableTracks[0] ?? tracks[0])
  }, [select])

  const step = useCallback(
    (direction: 1 | -1) => {
      const count = playableTracks.length
      if (!count) return
      const index = playableTracks.findIndex(track => track.id === currentRef.current?.id)
      const next = index < 0 ? (direction === 1 ? 0 : count - 1) : (index + direction + count) % count
      select(playableTracks[next])
    },
    [select],
  )

  const value = useMemo(
    () => ({ audioRef, currentTrack, isPlaying, errorMessage, select, toggle, step, videoOpen, closeVideo }),
    [currentTrack, isPlaying, errorMessage, select, toggle, step, videoOpen, closeVideo],
  )

  return (
    <MusicContext.Provider value={value}>
      {/* Nothing downloads until a song starts */}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => {
          // Started by itself, not through select
          if (!currentRef.current) {
            currentRef.current = playableTracks[0]
            setCurrentTrack(playableTracks[0])
          }
          setIsPlaying(true)
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => step(1)}
        onError={() => {
          setErrorMessage('Could not load this audio file.')
          setIsPlaying(false)
        }}
      />
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (!context) throw new Error('useMusic must be used inside <MusicProvider>')
  return context
}

/** The playback position in seconds. Separate from useMusic so only what shows it updates as the song plays. */
export function useMusicProgress() {
  const { audioRef } = useMusic()
  const [progress, setProgress] = useState({ currentTime: 0, duration: 0 })

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const update = () =>
      setProgress({ currentTime: audio.currentTime, duration: Number.isFinite(audio.duration) ? audio.duration : 0 })
    const events = ['timeupdate', 'durationchange', 'emptied', 'seeked']
    update()
    events.forEach(event => audio.addEventListener(event, update))
    return () => events.forEach(event => audio.removeEventListener(event, update))
  }, [audioRef])

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current
      if (!audio) return
      audio.currentTime = seconds
      // Shown at once, so a dragged slider does not jump back while the audio catches up
      setProgress(previous => ({ ...previous, currentTime: seconds }))
    },
    [audioRef],
  )

  return { ...progress, seek }
}

/** The loudness from 0 to 1, which is 0 while muted. */
export function useMusicVolume() {
  const { audioRef } = useMusic()
  const [volume, setVolumeState] = useState(1)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const update = () => {
      setVolumeState(audio.volume)
      setMuted(audio.muted || audio.volume === 0)
    }
    update()
    audio.addEventListener('volumechange', update)
    return () => audio.removeEventListener('volumechange', update)
  }, [audioRef])

  const setVolume = useCallback(
    (next: number) => {
      const audio = audioRef.current
      if (!audio) return
      audio.volume = next
      audio.muted = false
      setVolumeState(next)
      setMuted(next === 0)
    },
    [audioRef],
  )

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    // Dragged down to silence: there is no earlier level to go back to
    if (audio.volume === 0) setVolume(1)
    else audio.muted = !audio.muted
  }, [audioRef, setVolume])

  return { volume: muted ? 0 : volume, muted, setVolume, toggleMute }
}
