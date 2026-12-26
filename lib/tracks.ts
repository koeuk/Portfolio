export type Track = {
  id: number
  title: string
  artist?: string
  album?: string
  duration: string
  colors: [string, string]
  // Path to an audio file. Drop the file in /public/audio/ and reference it like '/audio/filename.m4a'.
  // Tracks without one show in the playlist, and the next and back buttons skip them.
  audio?: string
  // Small silent video for the floating card, without its extension: both '<clip>.mp4' and '<clip>.webp' (the still
  // picture) go in /public/clips/
  clip?: string
  // The original file, so `npm run add-song` knows this song is already here
  source?: string
}

export const tracks: Track[] = [
  { id: 7, title: 'ចុងបញ្ចប់ត្រលប់ទៅវិញទាំងដៃទទេរ', artist: 'All3rgy', duration: '3:27', colors: ['#1F2937', '#111827'], audio: '/audio/all3rgy.m4a', clip: '/clips/all3rgy', source: 'allgy-peseth.mp4' },
  { id: 8, title: 'Mcsey',            duration: '3:35', colors: ['#57534E', '#292524'], audio: '/audio/mcsey.m4a', clip: '/clips/mcsey', source: 'mcsey.mp4' },
  { id: 9, title: 'Tep Piset',        duration: '6:53', colors: ['#0F766E', '#155E75'], audio: '/audio/tep-piset.m4a', clip: '/clips/tep-piset', source: 'tep-piset.mp4' },
  { id: 10, title: '海嶼你',              duration: '4:54', colors: ['#0369A1', '#0C4A6E'], audio: '/audio/crbbit.m4a', clip: '/clips/crbbit', source: 'crbbit.mp4' },
  { id: 11, title: 'Remix 1',          duration: '3:02', colors: ['#BE123C', '#881337'], audio: '/audio/remix1.m4a', clip: '/clips/remix1', source: 'remix1.mp4' },
  { id: 12, title: 'Club 1',           duration: '3:56', colors: ['#6D28D9', '#4C1D95'], audio: '/audio/club1.m4a', clip: '/clips/club1', source: 'club1.mp4' },
  { id: 13, title: 'Need for Speed',   duration: '3:33', colors: ['#C2410C', '#7C2D12'], audio: '/audio/need-for-speed.m4a', clip: '/clips/need-for-speed', source: 'needforspeed.mp4' },
  { id: 14, title: 'War II',           duration: '1:10', colors: ['#4D7C0F', '#365314'], audio: '/audio/war-ii-1.m4a', clip: '/clips/war-ii-1', source: 'warII1.mp4' },
  { id: 15, title: 'My Brother', duration: '4:52', colors: ['#BE123C', '#881337'], audio: '/audio/mybrother.m4a', clip: '/clips/mybrother', source: 'mybrother.mp4' },
  // npm run add-song puts new songs above this line
  { id: 1, title: 'Time To Rise',     artist: 'VannDa ft. Master Kong Nay', duration: '4:38', colors: ['#DC2626', '#EAB308'] },
  { id: 2, title: 'Macho',            artist: 'VannDa',                     duration: '3:15', colors: ['#7C3AED', '#DB2777'] },
  { id: 3, title: 'Skull 2',          artist: 'VannDa',                     duration: '3:42', colors: ['#1E40AF', '#7C3AED'] },
  { id: 4, title: 'Lo-Fi Beats',      artist: 'Chillhop',                   duration: '3:42', colors: ['#8B5CF6', '#EC4899'] },
  { id: 5, title: 'Coding Focus',     artist: 'Deep Work',                  duration: '5:18', colors: ['#3B82F6', '#06B6D4'] },
  { id: 6, title: 'Late Night Code',  artist: 'Tycho',                      duration: '4:47', colors: ['#6366F1', '#8B5CF6'] },
]

export const playableTracks = tracks.filter(track => track.audio)
