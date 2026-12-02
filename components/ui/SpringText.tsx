import type { CSSProperties } from 'react'

/** Splits text into user-perceived characters, so Khmer clusters and emoji stay whole. */
function graphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    return Array.from(segmenter.segment(text), part => part.segment)
  }
  return Array.from(text)
}

/**
 * Text whose letters (or words, with `by="word"`) spring up one after another.
 * Screen readers get the plain text; the animated pieces are hidden from them.
 * Styles: `.spring-text` in globals.css.
 */
export function SpringText({
  text,
  by = 'letter',
  delay = 0,
  stagger = by === 'letter' ? 45 : 70,
  className,
}: {
  text: string
  by?: 'letter' | 'word'
  /** Milliseconds before the first piece starts */
  delay?: number
  /** Milliseconds between pieces */
  stagger?: number
  className?: string
}) {
  const words = text.split(' ')
  let index = 0

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="spring-text">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {(by === 'word' ? [word] : graphemes(word)).map((piece, pieceIndex) => (
              <span
                key={pieceIndex}
                className="spring-text__piece"
                style={{ '--spring-delay': `${delay + index++ * stagger}ms` } as CSSProperties}
              >
                {piece}
              </span>
            ))}
            {wordIndex < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </span>
  )
}
