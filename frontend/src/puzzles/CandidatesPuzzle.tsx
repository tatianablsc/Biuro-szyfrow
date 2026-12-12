import { useState } from 'react'
import { DAY_CABLES, DAY3_CANDIDATES, DAY3_INDICATOR, tryCandidate, type Candidate } from './chapter3Data'
import type { PuzzleProps } from './types'

function isDoubled(text: string): boolean {
  return text.slice(0, 3) === text.slice(3, 6)
}

export function CandidatesPuzzle({ onSolved }: PuzzleProps) {
  const [tried, setTried] = useState<Record<string, string>>({})
  const [wrong, setWrong] = useState(false)
  const id = (candidate: Candidate) => candidate.order.join('-') + ':' + candidate.ground

  return (
    <div className="space-y-5">
      <div className="border border-paper/20 bg-black/30 p-4 text-sm text-paper/75">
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
            <li key={key} className="flex flex-wrap items-center gap-3 border border-paper/20 px-4 py-2">
              <span className="font-mono">
                Rotors {candidate.order.join('-')} · position {candidate.ground}
              </span>
              <button
                type="button"
                aria-label={`Essayer ${candidate.order.join('-')} ${candidate.ground}`}
                onClick={() => setTried({ ...tried, [key]: tryCandidate(candidate) })}
                className="border border-paper/30 px-3 py-1 text-sm"
              >
                Déchiffrer l&apos;indicatif
              </button>
              {result && <span className="font-mono tracking-[0.3em] text-[#f0b429]">{result}</span>}
              {result && (
                <button
                  type="button"
                  aria-label={`Choisir ${candidate.order.join('-')} ${candidate.ground}`}
                  onClick={() => (isDoubled(result) ? onSolved() : setWrong(true))}
                  className="ml-auto bg-polish-red px-3 py-1 text-sm text-white"
                >
                  C&apos;est le réglage du jour
                </button>
              )}
            </li>
          )
        })}
      </ul>
      {wrong && (
        <p role="alert" className="text-sm text-polish-red">
          Non : avec le bon réglage, la clé du message apparaît deux fois de suite.
        </p>
      )}
    </div>
  )
}
