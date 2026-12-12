import { motion } from 'motion/react'
import { useState } from 'react'
import { femalePairs, INTERCEPTS, isFemale } from './chapter4Data'
import type { PuzzleProps } from './types'

export function FemalesPuzzle({ onSolved }: PuzzleProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [feedback, setFeedback] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const toggle = (indicator: string) => {
    setFeedback(null)
    setSelected(selected.includes(indicator) ? selected.filter((item) => item !== indicator) : [...selected, indicator])
  }

  const check = () => {
    const expected = INTERCEPTS.filter((item) => isFemale(item.indicator)).map((item) => item.indicator)
    const missing = expected.filter((item) => !selected.includes(item)).length
    const extra = selected.filter((item) => !expected.includes(item)).length
    if (missing === 0 && extra === 0) {
      setDone(true)
      onSolved()
    } else if (extra > 0) {
      setFeedback(`${extra} indicatif${extra > 1 ? 's' : ''} sélectionné${extra > 1 ? 's' : ''} n’${extra > 1 ? 'ont' : 'a'} pas de lettre répétée.`)
    } else {
      setFeedback(`Il manque encore ${missing} femelle${missing > 1 ? 's' : ''}.`)
    }
  }

  return (
    <div className="space-y-5">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INTERCEPTS.map((item) => {
          const active = selected.includes(item.indicator)
          const pairs = done ? femalePairs(item.indicator) : []
          return (
            <li key={item.indicator}>
              <button
                type="button"
                aria-pressed={active}
                aria-label={`Indicatif ${item.indicator}`}
                onClick={() => toggle(item.indicator)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  active ? 'border-[#c0304d] bg-[#a3213b]/20 shadow-[0_0_0_1px_rgb(192_48_77_/_0.5)]' : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <span className="text-[0.65rem] tracking-[0.25em] text-paper/45 uppercase">Clair · {item.ground}</span>
                <span className="font-mono text-lg tracking-[0.3em]">
                  {item.indicator.split('').map((letter, index) => {
                    const highlight = pairs.includes(index % 3)
                    return (
                      <motion.span
                        key={index}
                        animate={highlight ? { color: '#f0b429' } : {}}
                        className={`${index === 3 ? 'ml-2' : ''} ${highlight ? 'font-bold' : 'text-paper'}`}
                      >
                        {letter}
                      </motion.span>
                    )
                  })}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={check} className="btn-primary px-5 py-2">
          Valider la sélection ({selected.length})
        </button>
        {feedback && (
          <p role="alert" className="text-sm text-[#e0607a]">
            {feedback}
          </p>
        )}
      </div>
    </div>
  )
}
