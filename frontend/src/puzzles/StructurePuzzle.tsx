import { useState } from 'react'
import { ALPHABET, toIndex } from '../enigma/alphabet'
import { AD, AD_CYCLES, AD_STRUCTURE } from './chapter2Data'
import { parseStructure } from './chapter3Data'
import type { PuzzleProps } from './types'

const COLORS = ['#f0b429', '#4fb3d9', '#e86f5a', '#8fd18c', '#c39bd3', '#e8e6e3', '#e0a96d', '#7fc8c0']

const CORRECT = [...AD_STRUCTURE].sort((a, b) => b - a).join('.')

export function StructurePuzzle({ onSolved }: PuzzleProps) {
  const [found, setFound] = useState<string[]>([])
  const [wrong, setWrong] = useState(false)
  const [answer, setAnswer] = useState('')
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
            className="rounded-lg border border-paper/20 px-1 py-2 text-center font-mono"
          >
            {letter}→{AD[toIndex(letter)]}
          </button>
        ))}
      </div>
      <ul aria-label="Cycles trouvés" className="space-y-1 text-sm">
        {found.map((cycle, index) => (
          <li key={cycle} style={{ color: COLORS[index % COLORS.length] }} className="tracking-[0.2em]">
            ({cycle})
          </li>
        ))}
      </ul>
      {complete && (
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            if (parseStructure(answer) === CORRECT) {
              onSolved()
            } else {
              setWrong(true)
            }
          }}
        >
          <label className="flex min-w-64 flex-1 flex-col gap-1 text-sm text-paper/70">
            Longueur de chaque cycle, séparées par des espaces
            <input
              value={answer}
              onChange={(event) => {
                setAnswer(event.target.value)
                setWrong(false)
              }}
              className="field px-3 py-2 tracking-[0.2em]"
            />
          </label>
          <button type="submit" className="btn-primary px-4 py-2">
            Valider
          </button>
          {wrong && (
            <p role="alert" className="w-full text-sm text-[#e0607a]">
              Ce n&apos;est pas la bonne structure. Compte de nouveau les lettres de chaque cycle : le total doit faire 26.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
