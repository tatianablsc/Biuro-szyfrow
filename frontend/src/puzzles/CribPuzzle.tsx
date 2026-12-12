import { useState } from 'react'
import { conflictsAt, CRIB, CRIB_CIPHERTEXT, CRIB_MAX_OFFSET } from './chapter1Data'
import type { PuzzleProps } from './types'

export function CribPuzzle({ onSolved }: PuzzleProps) {
  const [offset, setOffset] = useState(0)
  const [wrong, setWrong] = useState(false)
  const conflicts = conflictsAt(offset)
  const visible = CRIB_CIPHERTEXT.slice(0, CRIB.length + CRIB_MAX_OFFSET + 4)

  const move = (delta: number) => {
    setOffset(Math.min(CRIB_MAX_OFFSET, Math.max(0, offset + delta)))
    setWrong(false)
  }

  return (
    <div className="space-y-5">
      <div className="overflow-x-auto border border-paper/20 bg-black/30 p-4">
        <div className="grid w-max gap-2 font-mono text-lg" style={{ gridTemplateColumns: `repeat(${visible.length}, 1.75rem)` }}>
          {visible.split('').map((letter, index) => (
            <span key={`c${index}`} className="text-center tracking-normal text-paper/80">
              {letter}
            </span>
          ))}
          {visible.split('').map((_, index) => {
            const cribIndex = index - offset
            const letter = cribIndex >= 0 && cribIndex < CRIB.length ? CRIB[cribIndex] : ''
            const clash = conflicts.includes(cribIndex)
            return (
              <span
                key={`w${index}`}
                data-clash={clash || undefined}
                className={`text-center ${clash ? 'bg-polish-red text-white' : 'text-[#4fb3d9]'}`}
              >
                {letter}
              </span>
            )
          })}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-label="Décaler à gauche" onClick={() => move(-1)} className="border border-paper/30 px-3 py-1">
          ◂
        </button>
        <span className="text-sm text-paper/70">Décalage : {offset}</span>
        <button type="button" aria-label="Décaler à droite" onClick={() => move(1)} className="border border-paper/30 px-3 py-1">
          ▸
        </button>
        <span className="text-sm text-paper/60">
          {conflicts.length === 0 ? 'Aucune lettre ne tombe sur elle-même.' : `${conflicts.length} lettre(s) tombent sur elles-mêmes.`}
        </span>
        <button
          type="button"
          onClick={() => (conflicts.length === 0 ? onSolved() : setWrong(true))}
          className="ml-auto bg-polish-red px-4 py-2 text-white hover:brightness-110"
        >
          Le mot est ici
        </button>
      </div>
      {wrong && (
        <p role="alert" className="text-sm text-polish-red">
          Impossible : une lettre rouge serait chiffrée en elle-même, et Enigma ne le fait jamais.
        </p>
      )}
    </div>
  )
}
