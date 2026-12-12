import { useState } from 'react'
import { cyclesOf } from '../enigma/cycles'
import { AD, AD_WITHOUT_CABLES, DAY_SETTINGS, OTHER_DAYS } from './chapter2Data'
import type { PuzzleProps } from './types'

export function CablesPuzzle({ onSolved }: PuzzleProps) {
  const [cables, setCables] = useState(true)
  const [wrong, setWrong] = useState(false)
  const cycles = cyclesOf(cables ? AD : AD_WITHOUT_CABLES)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-pressed={cables} onClick={() => setCables(!cables)} className="btn-secondary px-3 py-1">
          {cables ? `Câbles branchés : ${DAY_SETTINGS.plugboard.join(' ')}` : 'Aucun câble'}
        </button>
        <span className="text-sm text-paper/60">Clique pour brancher ou débrancher le tableau de connexions.</span>
      </div>
      <ul aria-label="Cycles du jour" className="space-y-1 panel p-4 font-mono">
        {cycles.map((cycle) => (
          <li key={cycle} className="tracking-[0.2em]">
            ({cycle})
          </li>
        ))}
      </ul>
      <fieldset className="space-y-3">
        <legend className="text-sm text-paper/70">
          Ces quatre relevés ont été faits avec d&apos;autres câbles. Lequel vient de la même position des rotors que le jour étudié ?
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {OTHER_DAYS.map((day) => (
            <button
              key={day.label}
              type="button"
              aria-label={day.label}
              onClick={() => (day.sameRotors ? onSolved() : setWrong(true))}
              className="card px-4 py-3 text-left font-mono text-sm transition-colors hover:border-paper/40"
            >
              <span className="mb-1 block text-[0.65rem] tracking-[0.25em] text-paper/45 uppercase">{day.label}</span>
              {day.cycles.map((cycle) => (
                <span key={cycle} className="block tracking-[0.15em] text-paper/85">
                  ({cycle})
                </span>
              ))}
            </button>
          ))}
        </div>
        {wrong && (
          <p role="alert" className="text-sm text-[#e0607a]">
            Non : ce relevé ne peut pas venir de la même position des rotors.
          </p>
        )}
      </fieldset>
    </div>
  )
}
