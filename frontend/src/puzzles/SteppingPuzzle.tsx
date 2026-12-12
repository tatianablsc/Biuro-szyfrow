import { useState } from 'react'
import { mod } from '../enigma/alphabet'
import { positionsFromLetters, positionsToLetters, type Positions } from '../enigma/machine'
import { expectedStepping, STEPPING_PRESSES, STEPPING_START } from './chapter1Data'
import type { PuzzleProps } from './types'

const SLOTS = ['gauche', 'milieu', 'droite']

export function SteppingPuzzle({ onSolved }: PuzzleProps) {
  const [guess, setGuess] = useState<number[]>(() => [...positionsFromLetters(STEPPING_START)])
  const [wrong, setWrong] = useState(false)
  const letters = positionsToLetters(guess as unknown as Positions)

  const turn = (slot: number, delta: number) => {
    setGuess(guess.map((value, index) => (index === slot ? mod(value + delta, 26) : value)))
    setWrong(false)
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 border border-paper/20 bg-black/30 p-4 text-sm text-paper/75 sm:grid-cols-3">
        <p>
          Rotors : <strong className="text-paper">I · II · III</strong>
        </p>
        <p>
          Encoches : I sur <strong>Q</strong>, II sur <strong>E</strong>, III sur <strong>V</strong>
        </p>
        <p>
          Départ : <strong className="tracking-[0.3em] text-paper">{STEPPING_START}</strong>, puis {STEPPING_PRESSES} frappes
        </p>
      </div>
      <div className="flex justify-center gap-6">
        {SLOTS.map((name, slot) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <button type="button" aria-label={`Rotor ${name} vers le haut`} onClick={() => turn(slot, 1)} className="px-3">
              ▲
            </button>
            <span className="font-display flex h-16 w-14 items-center justify-center border-2 border-paper/40 bg-paper text-3xl text-ink">
              {letters[slot]}
            </span>
            <button type="button" aria-label={`Rotor ${name} vers le bas`} onClick={() => turn(slot, -1)} className="px-3">
              ▼
            </button>
            <span className="text-xs text-paper/50">{name}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => (letters === expectedStepping() ? onSolved() : setWrong(true))}
          className="bg-polish-red px-4 py-2 text-white hover:brightness-110"
        >
          Valider la position
        </button>
      </div>
      {wrong && (
        <p role="alert" className="text-center text-sm text-polish-red">
          Pas tout à fait. Avance frappe par frappe, et regarde quand un rotor passe sur son encoche.
        </p>
      )}
    </div>
  )
}
