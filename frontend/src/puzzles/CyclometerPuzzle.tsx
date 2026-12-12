import { useState } from 'react'
import { ALPHABET, mod, toLetter } from '../enigma/alphabet'
import { CYCLOMETER_ANSWER, CYCLOMETER_TARGET, cyclometerCycles } from './chapter3Data'

const LAMP_COLORS = ['#e0607a', '#7cc0e0', '#e0c27c', '#9bd48f', '#c39bd3', '#e8e6e3', '#e09a6d', '#7fc8c0', '#d4d48f', '#a3a3f0', '#f0a3c8', '#8fd4c0', '#c0c0c0']
import type { PuzzleProps } from './types'

export function CyclometerPuzzle({ onSolved }: PuzzleProps) {
  const [right, setRight] = useState(0)
  const [wrong, setWrong] = useState(false)
  const cycles = cyclometerCycles(right)
  const colorOf = (letter: string) => LAMP_COLORS[cycles.findIndex((cycle) => cycle.includes(letter)) % LAMP_COLORS.length]

  const turn = (delta: number) => {
    setRight(mod(right + delta, 26))
    setWrong(false)
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-6 panel p-5 sm:grid-cols-[auto_1fr]">
        <div className="flex items-center gap-4">
          {['A', 'A'].map((letter, index) => (
            <span key={index} className="font-display flex h-16 w-14 items-center justify-center rounded-xl border-2 border-paper/20 bg-cream/70 text-3xl text-[#141417]">
              {letter}
            </span>
          ))}
          <div className="flex flex-col items-center">
            <button type="button" aria-label="Tourner le rotor de droite vers le haut" onClick={() => turn(1)} className="px-3">
              ▲
            </button>
            <span className="font-display flex h-16 w-14 items-center justify-center rounded-xl border-2 border-polish-red bg-cream text-3xl text-[#141417]">
              {toLetter(right)}
            </span>
            <button type="button" aria-label="Tourner le rotor de droite vers le bas" onClick={() => turn(-1)} className="px-3">
              ▼
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs tracking-[0.3em] text-paper/60 uppercase">Lampes du cyclomètre</p>
          <div className="grid grid-cols-13 gap-1.5" aria-label="Lampes du cyclomètre">
            {ALPHABET.split('').map((letter) => (
              <span
                key={letter}
                className="grid h-8 place-items-center rounded-full border text-xs font-mono"
                style={{ color: colorOf(letter), borderColor: colorOf(letter), boxShadow: `0 0 10px ${colorOf(letter)}55` }}
              >
                {letter}
              </span>
            ))}
          </div>
          <p className="text-xs text-paper/50">Chaque couleur correspond à un cycle. Compte les lampes de chaque couleur.</p>
          <p className="text-sm text-paper/60">
            Cherchée : <strong className="text-paper">{CYCLOMETER_TARGET.split('.').join(' · ')}</strong>
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => (toLetter(right) === CYCLOMETER_ANSWER ? onSolved() : setWrong(true))}
        className="btn-primary px-4 py-2"
      >
        C&apos;est cette position
      </button>
      {wrong && (
        <p role="alert" className="text-sm text-[#e0607a]">
          Les lampes ne donnent pas la structure cherchée à cette position.
        </p>
      )}
    </div>
  )
}
