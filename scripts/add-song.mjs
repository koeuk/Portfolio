/**
 * Adds songs to the site's player. For each new video or audio file it makes a small sound file, a small silent video
 * and a still picture, then adds the song to lib/tracks.ts. The original file is only read, never changed.
 *
 *   npm run add-song                          every new file in public/videos, asking for each title and artist
 *   npm run add-song -- <file>                one file, from anywhere on the computer
 *   npm run add-song -- <file> --title "Song name" --artist "Singer"
 *
 * Needs ffmpeg.
 */

import { execFile } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, extname, join, resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs, promisify } from 'node:util'

const run = promisify(execFile)
const root = resolve(fileURLToPath(import.meta.url), '../..')
const inbox = join(root, 'public/videos')
const tracksFile = join(root, 'lib/tracks.ts')

const MARKER = '  // npm run add-song puts new songs above this line'
const MEDIA = new Set(['.mp4', '.mkv', '.webm', '.mov', '.m4v', '.avi', '.mp3', '.m4a', '.wav', '.ogg', '.opus', '.flac', '.aac'])
// Videos in public/videos that are not songs
const NOT_SONGS = new Set(['portfolio-intro.mp4'])
const COLORS = [
  ['#0369A1', '#0C4A6E'],
  ['#BE123C', '#881337'],
  ['#6D28D9', '#4C1D95'],
  ['#C2410C', '#7C2D12'],
  ['#4D7C0F', '#365314'],
  ['#0F766E', '#134E4A'],
  ['#A21CAF', '#701A75'],
]

/** A problem to explain to the user in one line, without a stack trace */
class Problem extends Error {}

const ffmpeg = (...args) => run('ffmpeg', ['-v', 'error', '-nostdin', '-y', ...args], { maxBuffer: 1e8 })

async function probe(file) {
  try {
    const { stdout } = await run('ffprobe', ['-v', 'error', '-of', 'json', '-show_entries', 'format=duration:stream=codec_type:stream_disposition=attached_pic', file])
    const { format = {}, streams = [] } = JSON.parse(stdout)
    return {
      seconds: Number(format.duration) || 0,
      hasSound: streams.some(stream => stream.codec_type === 'audio'),
      // The cover picture inside many music files also counts as a video stream
      hasVideo: streams.some(stream => stream.codec_type === 'video' && !stream.disposition?.attached_pic),
    }
  } catch (error) {
    if (error.code === 'ENOENT') throw new Problem('ffmpeg is not installed. On Ubuntu: sudo apt install ffmpeg')
    throw new Problem('cannot be read. If it is still downloading, wait for it to finish and try again.')
  }
}

const nameOf = file => basename(file, extname(file))

/** "my_song-name2" becomes "My Song Name 2" */
const titleFrom = file =>
  nameOf(file)
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z0-9])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^| )([a-z])/g, (_, space, letter) => space + letter.toUpperCase())

const slugFrom = file => nameOf(file).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50)

const quote = text => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\s+/g, ' ').trim()}'`

const isAdded = (tracks, file) => tracks.includes(`source: ${quote(basename(file))}`)

async function addSong(file, { seconds, hasVideo }, { title, artist }) {
  const before = await readFile(tracksFile, 'utf8')
  const id = Math.max(0, ...[...before.matchAll(/\bid: (\d+)/g)].map(match => Number(match[1]))) + 1
  const taken = name => ['audio', 'clips'].some(folder => ['.m4a', '.mp4', '.webp'].some(type => existsSync(join(root, 'public', folder, name + type))))
  const base = slugFrom(file) || 'song'
  const slug = taken(base) || base === 'song' ? `${base}-${id}` : base

  const work = await mkdtemp(join(tmpdir(), 'add-song-'))
  try {
    const sound = join(work, 'sound.m4a')
    const clip = join(work, 'clip.mp4')
    const still = join(work, 'still.webp')
    const frame = 'scale=400:226:force_original_aspect_ratio=increase,crop=400:226'
    const jobs = [ffmpeg('-i', file, '-vn', '-map_metadata', '-1', '-ac', '2', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', sound)]
    if (hasVideo) {
      jobs.push(
        ffmpeg('-i', file, '-an', '-map_metadata', '-1', '-vf', `fps=20,${frame}`, '-c:v', 'libx264', '-preset', 'fast', '-crf', '31', '-maxrate', '260k', '-bufsize', '520k', '-g', '100', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', clip),
        // "thumbnail" picks the most typical of the next 100 pictures, which avoids black ones
        ffmpeg('-ss', String(seconds * 0.3), '-i', file, '-vf', `thumbnail,${frame}`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '78', still),
      )
    }
    // Every job ends before the work folder is removed, even when one of them fails
    const failed = (await Promise.allSettled(jobs)).find(result => result.status === 'rejected')
    if (failed) throw new Problem(`could not be converted: ${String(failed.reason.stderr || failed.reason.message).trim().split('\n')[0]}`)

    const length = Math.floor((await probe(sound)).seconds)
    const [from, to] = COLORS[id % COLORS.length]
    const fields = [
      `id: ${id}`,
      `title: ${quote(title)}`,
      artist && `artist: ${quote(artist)}`,
      `duration: '${Math.floor(length / 60)}:${String(length % 60).padStart(2, '0')}'`,
      `colors: ['${from}', '${to}']`,
      `audio: '/audio/${slug}.m4a'`,
      hasVideo && `clip: '/clips/${slug}'`,
      `source: ${quote(basename(file))}`,
    ].filter(Boolean)

    // Read again: the list may have been edited while the song was converting
    const now = await readFile(tracksFile, 'utf8')
    if (!now.includes(MARKER)) throw new Problem(`was not added: this line is missing from the end of the list in lib/tracks.ts:\n${MARKER}`)

    await mkdir(join(root, 'public/audio'), { recursive: true })
    await copyFile(sound, join(root, 'public/audio', `${slug}.m4a`))
    if (hasVideo) {
      await mkdir(join(root, 'public/clips'), { recursive: true })
      await copyFile(clip, join(root, 'public/clips', `${slug}.mp4`))
      await copyFile(still, join(root, 'public/clips', `${slug}.webp`))
    }
    // Last, so the list never names a file that is not there. A function, because "$" in a title is special in a string
    await writeFile(tracksFile, now.replace(MARKER, () => `  { ${fields.join(', ')} },\n${MARKER}`))
  } finally {
    await rm(work, { recursive: true, force: true })
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { title: { type: 'string' }, artist: { type: 'string' } },
  })
  if (positionals.length !== 1 && (values.title || values.artist)) throw new Problem('--title and --artist need one file.')

  // npm runs this in the project folder; INIT_CWD is where the user typed the command
  const here = process.env.INIT_CWD || process.cwd()
  const files = positionals.length
    ? positionals.map(file => resolve(here, file))
    : (await readdir(inbox).catch(() => []))
        .filter(name => MEDIA.has(extname(name).toLowerCase()) && !NOT_SONGS.has(name))
        .sort()
        .map(name => join(inbox, name))

  const tracks = await readFile(tracksFile, 'utf8')
  const fresh = files.filter(file => !isAdded(tracks, file))
  if (positionals.length) {
    files.filter(file => !fresh.includes(file)).forEach(file => console.log(`${basename(file)} is already in the playlist.`))
  } else if (!fresh.length) {
    console.log('No new songs in public/videos.')
  }

  const prompt = process.stdin.isTTY && fresh.length ? createInterface({ input: process.stdin, output: process.stdout }) : null
  const ask = async question => (prompt ? (await prompt.question(question)).trim() : '')
  let added = 0
  let failed = 0

  for (const file of fresh) {
    try {
      if (!existsSync(file)) throw new Problem('was not found.')
      const media = await probe(file)
      if (!media.hasSound) throw new Problem('has no sound.')
      const suggested = titleFrom(file) || 'Untitled'
      if (prompt) console.log(`\n${basename(file)}`)
      const title = values.title?.trim() || (await ask(`  Title (Enter for "${suggested}"): `)) || suggested
      const artist = values.artist?.trim() ?? (values.title ? '' : await ask('  Artist (Enter to skip): '))
      console.log(`  Converting ${basename(file)}. This can take a minute...`)
      await addSong(file, media, { title, artist })
      console.log(`  Added "${title}"${artist ? ` by ${artist}` : ''}.`)
      added++
    } catch (error) {
      if (!(error instanceof Problem)) throw error
      console.error(`  ${basename(file)} ${error.message}`)
      failed++
    }
  }
  prompt?.close()

  if (added) console.log(`\nDone: ${added} added. Commit lib/tracks.ts, public/audio and public/clips.`)
  if (failed) process.exitCode = 1
}

main().catch(error => {
  // Ctrl+C or Ctrl+D at a question
  if (error.name === 'AbortError') console.log('\nStopped.')
  else console.error(error instanceof Problem || error.code?.startsWith('ERR_PARSE_ARGS') ? error.message : error)
  process.exitCode = 1
})
