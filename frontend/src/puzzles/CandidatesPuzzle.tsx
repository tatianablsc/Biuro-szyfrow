import { useState } from 'react'
import { AnswerForm } from './AnswerForm'
import { DAY_CABLES, DAY3_CANDIDATES, DAY3_INDICATOR, DAY3_KEY, tryCandidate, type Candidate } from './chapter3Data'
import type { PuzzleProps } from './types'

export function CandidatesPuzzle({ onSolved }: PuzzleProps) {
  const [tried, setTried] = useState<Record<string, string>>({})
  const id = (candidate: Candidate) => candidate.order.join('-') + ':' + candidate.ground

  return (
    <div className="space-y-5">
      <div className="panel p-4 text-sm text-paper/75">
        <p>
          Indicatif d&apos;un message du jour : <strong className="tracking-[0.3em] text-paper">{DAY3_INDICATOR}</strong>
        </p>
        <p>Câbles du jour, déjà retrouvés : {DAY_CABLES.join(' ')}</p>
      </div>
      <ul className="grid gap-2">
        {DAY3_CANDIDATES.map((candidate) => {
          const key = id(candidate)
          const result = tried[key]
          return (
            <li key={key} className="card flex flex-wrap items-center gap-3 px-4 py-3">
              <span className="font-mono">
                Rotors {candidate.order.join('-')} · position {candidate.ground}
              </span>
              <button
                type="button"
                aria-label={`Essayer ${candidate.order.join('-')} ${candidate.ground}`}
                onClick={() => setTried({ ...tried, [key]: tryCandidate(candidate) })}
                className="btn-secondary px-3 py-1 text-sm"
              >
                Déchiffrer l&apos;indicatif
              </button>
              {result && <span className="font-mono tracking-[0.3em] text-[#f0b429]">{result}</span>}
            </li>
          )
        })}
      </ul>
      <AnswerForm expected={DAY3_KEY} label="Clé du message (3 lettres)" onSolved={onSolved} />
    </div>
  )
}
