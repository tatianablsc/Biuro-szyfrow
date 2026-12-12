import { useState } from 'react'
import { cyclesOf } from '../enigma/cycles'
import { AD, AD_WITHOUT_CABLES, DAY_SETTINGS } from './chapter2Data'
import type { PuzzleProps } from './types'

const ANSWERS = ['Les lettres de chaque cycle', 'Le nombre et la longueur des cycles', 'Rien du tout']

export function CablesPuzzle({ onSolved }: PuzzleProps) {
  const [cables, setCables] = useState(true)
  const [wrong, setWrong] = useState(false)
  const cycles = cyclesOf(cables ? AD : AD_WITHOUT_CABLES).sort((a, b) => b.length - a.length)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-pressed={cables}
          onClick={() => setCables(!cables)}
          className="border border-paper/30 px-3 py-1 aria-pressed:border-polish-red"
        >
          {cables ? `Câbles branchés : ${DAY_SETTINGS.plugboard.join(' ')}` : 'Aucun câble'}
        </button>
        <span className="text-sm text-paper/60">Clique pour brancher ou débrancher le tableau de connexions.</span>
      </div>
      <ul aria-label="Cycles du jour" className="space-y-1 border border-paper/20 bg-black/30 p-4 font-mono">
        {cycles.map((cycle) => (
          <li key={cycle} className="tracking-[0.2em]">
            ({cycle}) <span className="text-paper/50">· {cycle.length}</span>
          </li>
        ))}
      </ul>
      <fieldset className="space-y-2">
        <legend className="text-sm text-paper/70">Qu&apos;est-ce qui ne change pas quand on modifie les câbles ?</legend>
        <div className="flex flex-wrap gap-2">
          {ANSWERS.map((answer) => (
            <button
              key={answer}
              type="button"
              onClick={() => (answer === ANSWERS[1] ? onSolved() : setWrong(true))}
              className="border border-paper/30 px-3 py-1 hover:border-polish-red"
            >
              {answer}
            </button>
          ))}
        </div>
        {wrong && (
          <p role="alert" className="text-sm text-polish-red">
            Regarde bien : les lettres bougent, mais compte les longueurs.
          </p>
        )}
      </fieldset>
    </div>
  )
}
