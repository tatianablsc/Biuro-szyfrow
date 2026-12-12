import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { toLetter } from '../enigma/alphabet'
import { litCells, SHEET_ANSWER, SHEET_DECK, SHEET_MESSAGES } from './chapter4Data'
import type { PuzzleProps } from './types'

const LETTERS = Array.from({ length: 26 }, (_, index) => toLetter(index))

export function ZygalskiPuzzle({ onSolved }: PuzzleProps) {
  const [placed, setPlaced] = useState<string[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [found, setFound] = useState<string | null>(null)
  const lit = useMemo(
    () => new Set(placed.length === 0 ? [] : litCells(SHEET_MESSAGES.filter((item) => placed.includes(item.indicator)))),
    [placed],
  )

  const place = (indicator: string, sheet: boolean) => {
    if (placed.includes(indicator)) {
      return
    }
    if (!sheet) {
      setMessage(`L’indicatif ${indicator} n’a pas de femelle : Zygalski n’a pas de feuille pour lui.`)
      return
    }
    setPlaced([...placed, indicator])
    setMessage(null)
  }

  const pick = (cell: number) => {
    const answer = toLetter(Math.floor(cell / 26)) + toLetter(cell % 26)
    if (lit.size > 1) {
      setMessage('La lumière passe encore par plusieurs trous : pose d’autres feuilles.')
      return
    }
    if (answer === SHEET_ANSWER) {
      setFound(answer)
      onSolved()
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_260px]">
      <div className="panel overflow-x-auto p-4">
        <div className="mx-auto grid w-max grid-cols-[repeat(27,minmax(0,1fr))] gap-[2px]">
          <span />
          {LETTERS.map((letter) => (
            <span key={letter} className="grid h-4 w-4 place-items-center text-[0.55rem] text-paper/40">
              {letter}
            </span>
          ))}
          {LETTERS.map((rowLetter, column) => (
            <div key={rowLetter} className="contents">
              <span className="grid h-4 w-4 place-items-center text-[0.55rem] text-paper/40">{rowLetter}</span>
              {LETTERS.map((_, row) => {
                const cell = column * 26 + row
                const on = lit.has(cell)
                return on ? (
                  <motion.button
                    key={cell}
                    type="button"
                    aria-label={`Trou ${toLetter(column)}${toLetter(row)}`}
                    onClick={() => pick(cell)}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`h-4 w-4 rounded-full ${
                      'bg-[#f4e4c0]/85 shadow-[0_0_6px_rgb(244_228_192_/_0.6)]'
                    }`}
                  />
                ) : (
                  <span key={cell} className="h-4 w-4 rounded-[3px] bg-white/[0.04]" />
                )
              })}
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-paper/50">
          Lignes : anneau du milieu · Colonnes : anneau de droite
        </p>
      </div>

      <div className="space-y-4">
        <div className="card p-4">
          <p className="text-xs tracking-[0.25em] text-paper/50 uppercase">Feuilles posées</p>
          <p className="font-display mt-1 text-3xl">{placed.length}</p>
          <p className="mt-1 text-sm text-paper/60">Clique sur un message pour poser sa feuille.</p>
        </div>
        <ol aria-label="Messages du jour" className="space-y-1.5 text-sm">
          {SHEET_DECK.map((item) => {
            const on = placed.includes(item.indicator)
            return (
              <li key={item.indicator}>
                <button
                  type="button"
                  aria-label={`Feuille ${item.indicator}`}
                  aria-pressed={on}
                  onClick={() => place(item.indicator, item.sheet)}
                  className={`flex w-full justify-between rounded-xl px-3 py-1.5 font-mono transition-colors ${
                    on ? 'bg-[#a3213b]/25 text-paper' : 'text-paper/70 hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.ground}</span>
                  <span className="tracking-[0.2em]">{item.indicator}</span>
                </button>
              </li>
            )
          })}
        </ol>
        {message && (
          <p role="alert" className="text-sm text-[#e0607a]">
            {message}
          </p>
        )}
        {found && (
          <p className="text-sm text-[#7cc074]">
            Décalage des anneaux : <strong className="tracking-[0.3em]">{found}</strong>
          </p>
        )}
      </div>
    </div>
  )
}
