import { useState } from 'react'
import { mod, toLetter } from '../enigma/alphabet'
import { CYCLOMETER_ANSWER, CYCLOMETER_TARGET, cyclometerReading } from './chapter3Data'
import type { PuzzleProps } from './types'

export function CyclometerPuzzle({ onSolved }: PuzzleProps) {
  const [right, setRight] = useState(0)
  const [wrong, setWrong] = useState(false)
  const reading = cyclometerReading(right).split('.').map(Number)

  const turn = (delta: number) => {
    setRight(mod(right + delta, 26))
    setWrong(false)
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-6 border border-paper/20 bg-black/30 p-5 sm:grid-cols-[auto_1fr]">
        <div className="flex items-center gap-4">
          {['A', 'A'].map((letter, index) => (
            <span key={index} className="font-display flex h-16 w-14 items-center justify-center border-2 border-paper/20 bg-paper/60 text-3xl text-ink">
              {letter}
            </span>
          ))}
          <div className="flex flex-col items-center">
            <button type="button" aria-label="Tourner le rotor de droite vers le haut" onClick={() => turn(1)} className="px-3">
              ▲
            </button>
            <span className="font-display flex h-16 w-14 items-center justify-center border-2 border-polish-red bg-paper text-3xl text-ink">
              {toLetter(right)}
            </span>
            <button type="button" aria-label="Tourner le rotor de droite vers le bas" onClick={() => turn(-1)} className="px-3">
              ▼
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs tracking-[0.3em] text-paper/60 uppercase">Lampes du cyclomètre</p>
          <div className="flex flex-wrap items-end gap-1" aria-label={`Cycles lus : ${reading.join(' ')}`}>
            {reading.map((length, index) => (
              <span key={index} className="flex w-6 flex-col items-center gap-1">
                <span className="w-4 bg-[#f0b429]" style={{ height: `${length * 6}px` }} />
                <span className="text-xs text-paper/70">{length}</span>
              </span>
            ))}
          </div>
          <p className="text-sm text-paper/60">
            Cherchée : <strong className="text-paper">{CYCLOMETER_TARGET.split('.').join(' · ')}</strong>
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => (toLetter(right) === CYCLOMETER_ANSWER ? onSolved() : setWrong(true))}
        className="bg-polish-red px-4 py-2 text-white hover:brightness-110"
      >
        C&apos;est cette position
      </button>
      {wrong && (
        <p role="alert" className="text-sm text-polish-red">
          Les lampes ne donnent pas la structure cherchée à cette position.
        </p>
      )}
    </div>
  )
}
