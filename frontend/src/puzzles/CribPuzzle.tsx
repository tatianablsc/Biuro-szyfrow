import { useState } from 'react'
import { CRIB, CRIB_CIPHERTEXT, CRIB_MAX_OFFSET, possibleOffsets } from './chapter1Data'
import type { PuzzleProps } from './types'

const EXPECTED = possibleOffsets()

export function CribPuzzle({ onSolved }: PuzzleProps) {
  const [offset, setOffset] = useState(0)
  const [marked, setMarked] = useState<number[]>([])
  const [feedback, setFeedback] = useState<string | null>(null)
  const visible = CRIB_CIPHERTEXT.slice(0, CRIB.length + CRIB_MAX_OFFSET)
  const isMarked = marked.includes(offset)

  const move = (delta: number) => {
    setOffset(Math.min(CRIB_MAX_OFFSET, Math.max(0, offset + delta)))
    setFeedback(null)
  }

  const toggle = () => {
    setMarked(isMarked ? marked.filter((value) => value !== offset) : [...marked, offset].sort((a, b) => a - b))
    setFeedback(null)
  }

  const check = () => {
    const impossible = marked.filter((value) => !EXPECTED.includes(value))
    const missing = EXPECTED.filter((value) => !marked.includes(value))
    if (impossible.length === 0 && missing.length === 0) {
      onSolved()
    } else if (impossible.length > 0) {
      setFeedback(`Au moins une des places marquées est impossible : une lettre y tombe sur elle-même.`)
    } else {
      setFeedback(`Il manque ${missing.length} place${missing.length > 1 ? 's' : ''} possible${missing.length > 1 ? 's' : ''}.`)
    }
  }

  return (
    <div className="space-y-5">
      <div className="overflow-x-auto panel p-4">
        <div className="grid w-max gap-x-1 gap-y-2 font-mono text-lg" style={{ gridTemplateColumns: `repeat(${visible.length}, 1.75rem)` }}>
          {visible.split('').map((_, index) => (
            <span key={`n${index}`} className="text-center text-[0.6rem] text-paper/35">
              {index}
            </span>
          ))}
          {visible.split('').map((letter, index) => (
            <span key={`c${index}`} className="text-center text-paper/85">
              {letter}
            </span>
          ))}
          {visible.split('').map((_, index) => {
            const cribIndex = index - offset
            const letter = cribIndex >= 0 && cribIndex < CRIB.length ? CRIB[cribIndex] : ''
            return (
              <span key={`w${index}`} className={`rounded text-center ${letter ? 'bg-ink/[0.06] text-[#e0607a]' : ''}`}>
                {letter}
              </span>
            )
          })}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-label="Décaler à gauche" onClick={() => move(-1)} className="btn-secondary px-3 py-1">
          ◂
        </button>
        <span className="text-sm text-paper/70">
          Décalage : {offset} / {CRIB_MAX_OFFSET}
        </span>
        <button type="button" aria-label="Décaler à droite" onClick={() => move(1)} className="btn-secondary px-3 py-1">
          ▸
        </button>
        <button type="button" aria-pressed={isMarked} onClick={toggle} className={isMarked ? 'btn-primary px-4 py-1.5' : 'btn-secondary px-4 py-1.5'}>
          {isMarked ? 'Place marquée possible' : 'Marquer cette place possible'}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-paper/70">
          Places possibles : {marked.length === 0 ? 'aucune pour l’instant' : marked.join(', ')}
        </p>
        <button type="button" onClick={check} className="btn-primary ml-auto px-4 py-2">
          Valider les places
        </button>
      </div>
      {feedback && (
        <p role="alert" className="text-sm text-[#e0607a]">
          {feedback}
        </p>
      )}
    </div>
  )
}
