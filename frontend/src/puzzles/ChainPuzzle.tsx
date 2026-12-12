import { useState } from 'react'
import { INDICATORS } from './chapter2Data'
import type { PuzzleProps } from './types'

export function ChainPuzzle({ onSolved }: PuzzleProps) {
  const [chain, setChain] = useState('A')
  const [wrong, setWrong] = useState<string | null>(null)
  const current = chain[chain.length - 1]
  const closed = chain.length > 1 && current === 'A'

  const pick = (indicator: string) => {
    if (closed) {
      return
    }
    if (indicator[0] !== current) {
      setWrong(indicator)
      return
    }
    setWrong(null)
    const next = chain + indicator[3]
    setChain(next)
    if (indicator[3] === 'A') {
      onSolved()
    }
  }

  return (
    <div className="space-y-5">
      <div className="panel p-4">
        <p className="text-sm text-paper/70">
          Chaîne : <span className="font-display text-2xl tracking-[0.3em] text-[#f0b429]">{chain.split('').join(' → ')}</span>
        </p>
        <p className="mt-1 text-sm text-paper/60">
          {closed ? 'Le cycle est refermé.' : 'Clique sur l’indicatif suivant de la chaîne.'}
        </p>
      </div>
      <ul aria-label="Indicatifs interceptés" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {INDICATORS.map((indicator) => (
          <li key={indicator}>
            <button
              type="button"
              onClick={() => pick(indicator)}
              className={`w-full rounded-lg border px-2 py-1.5 font-mono tracking-[0.2em] ${
                wrong === indicator ? 'border-polish-red text-polish-red' : 'border-paper/20 text-paper/80 hover:border-paper/60'
              }`}
            >
              {indicator}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
