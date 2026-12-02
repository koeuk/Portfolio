import type { CSSProperties } from 'react'

/*
 * Animated page background: a drifting line grid, light beams that travel
 * along the grid lines, a few grid squares that softly light up, and floating
 * glows. Positions are fixed (not random) so server and client HTML match.
 * All motion is CSS, in globals.css under "Animated page background".
 */

// Grid lines are 40px apart; beams sit on line `row` / `col`
const horizontalBeams = [
  { row: 4, duration: 9, delay: 0 },
  { row: 11, duration: 11, delay: 3.5 },
  { row: 17, duration: 10, delay: 7 },
  { row: 23, duration: 12, delay: 1.5 },
]
const verticalBeams = [
  { col: 7, duration: 10, delay: 2 },
  { col: 19, duration: 12, delay: 6 },
  { col: 31, duration: 9, delay: 0.5 },
  { col: 42, duration: 11, delay: 4.5 },
]
const litCells = [
  { col: 5, row: 6, delay: 0 },
  { col: 12, row: 3, delay: 1.6 },
  { col: 22, row: 9, delay: 3.2 },
  { col: 34, row: 5, delay: 4.8 },
  { col: 40, row: 14, delay: 2.4 },
  { col: 9, row: 18, delay: 5.6 },
  { col: 27, row: 20, delay: 0.8 },
  { col: 45, row: 22, delay: 4 },
]

const vars = (values: Record<string, string | number>) => values as CSSProperties

export function PageBackground() {
  return (
    <div className="page-bg" aria-hidden>
      <div className="page-bg__grid" />
      <div className="page-bg__motion">
        {litCells.map(cell => (
          <span
            key={`cell-${cell.col}-${cell.row}`}
            className="page-bg__cell"
            style={vars({ '--col': cell.col, '--row': cell.row, '--delay': `${cell.delay}s` })}
          />
        ))}
        {horizontalBeams.map(beam => (
          <span
            key={`h-${beam.row}`}
            className="page-bg__beam page-bg__beam--x"
            style={vars({ '--row': beam.row, '--duration': `${beam.duration}s`, '--delay': `${beam.delay}s` })}
          />
        ))}
        {verticalBeams.map(beam => (
          <span
            key={`v-${beam.col}`}
            className="page-bg__beam page-bg__beam--y"
            style={vars({ '--col': beam.col, '--duration': `${beam.duration}s`, '--delay': `${beam.delay}s` })}
          />
        ))}
      </div>
      <div className="page-bg__glow page-bg__glow--a" />
      <div className="page-bg__glow page-bg__glow--b" />
      <div className="page-bg__glow page-bg__glow--c" />
    </div>
  )
}
