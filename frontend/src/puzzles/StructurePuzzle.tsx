import { useState } from 'react'
import { ALPHABET, toIndex } from '../enigma/alphabet'
import { formatStructure } from '../enigma/cycles'
import { AD, AD_CYCLES, AD_STRUCTURE } from './chapter2Data'
import type { PuzzleProps } from './types'

const COLORS = ['#f0b429', '#4fb3d9', '#e86f5a', '#8fd18c', '#c39bd3', '#f4ecd8', '#e0a96d', '#7fc8c0']

const CORRECT = formatStructure(AD_STRUCTURE)
const OPTIONS = ['13 · 13', '8 · 8 · 5 · 4 · 1', CORRECT, '9 · 8 · 5 · 4']

export function StructurePuzzle({ onSolved }: PuzzleProps) {
  const [found, setFound] = useState<string[]>([])
  const [wrong, setWrong] = useState(false)
  const colorOf = (letter: string) => {
    const index = found.findIndex((cycle) => cycle.includes(letter))
    return index === -1 ? undefined : COLORS[index % COLORS.length]
  }
  const complete = found.length === AD_CYCLES.length

  const trace = (letter: string) => {
    if (colorOf(letter)) {
      return
    }
    const cycle = AD_CYCLES.find((candidate) => candidate.includes(letter))
    if (cycle) {
      setFound([...found, cycle])
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-9 lg:grid-cols-13">
        {ALPHABET.split('').map((letter) => (
          <button
            key={letter}
            type="button"
            aria-label={`${letter} donne ${AD[toIndex(letter)]}`}
            onClick={() => trace(letter)}
            style={{ borderColor: colorOf(letter), color: colorOf(letter) }}
            className="border border-paper/20 px-1 py-2 text-center font-mono"
          >
            {letter}→{AD[toIndex(letter)]}
          </button>
        ))}
      </div>
      <ul aria-label="Cycles trouvés" className="space-y-1 text-sm">
        {found.map((cycle, index) => (
          <li key={cycle} style={{ color: COLORS[index % COLORS.length] }} className="tracking-[0.2em]">
            ({cycle}) · {cycle.length} lettre{cycle.length > 1 ? 's' : ''}
          </li>
        ))}
      </ul>
      {complete && (
        <fieldset className="space-y-2">
          <legend className="text-sm text-paper/70">Quelle est la structure des cycles de ce jour ?</legend>
          <div className="flex flex-wrap gap-2">
            {OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => (option === CORRECT ? onSolved() : setWrong(true))}
                className="border border-paper/30 px-3 py-1 hover:border-polish-red"
              >
                {option}
              </button>
            ))}
          </div>
          {wrong && (
            <p role="alert" className="text-sm text-polish-red">
              Non. Compte la longueur de chaque cycle trouvé, de la plus grande à la plus petite.
            </p>
          )}
        </fieldset>
      )}
    </div>
  )
}
