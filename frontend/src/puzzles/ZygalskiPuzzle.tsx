import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { toLetter } from '../enigma/alphabet'
import { litCells, SHEET_ANSWER, SHEET_MESSAGES } from './chapter4Data'
import type { PuzzleProps } from './types'

const LETTERS = Array.from({ length: 26 }, (_, index) => toLetter(index))

export function ZygalskiPuzzle({ onSolved }: PuzzleProps) {
  const [placed, setPlaced] = useState(0)
  const [message, setMessage] = useState<string | null>(null)
  const [found, setFound] = useState<string | null>(null)
  const lit = useMemo(() => new Set(placed === 0 ? [] : litCells(SHEET_MESSAGES.slice(0, placed))), [placed])

  const pick = (cell: number) => {
    const answer = toLetter(Math.floor(cell / 26)) + toLetter(cell % 26)
    if (lit.size > 1) {
      setMessage(`La lumière passe encore par ${lit.size} trous : pose d’autres feuilles.`)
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
                      lit.size === 1 ? 'bg-[#f0b429] shadow-[0_0_12px_#f0b429]' : 'bg-[#f4e4c0]/80 shadow-[0_0_6px_rgb(244_228_192_/_0.6)]'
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
          <p className="font-display mt-1 text-3xl">
            {placed}/{SHEET_MESSAGES.length}
          </p>
          <p className="mt-1 text-sm text-paper/60">{placed === 0 ? 'Aucune lumière ne passe encore.' : `${lit.size} trou${lit.size > 1 ? 's' : ''} éclairé${lit.size > 1 ? 's' : ''}`}</p>
        </div>
        <ol className="space-y-1.5 text-sm">
          {SHEET_MESSAGES.map((item, index) => (
            <li
              key={item.indicator}
              className={`flex justify-between rounded-xl px-3 py-1.5 font-mono ${index < placed ? 'bg-[#a3213b]/20 text-paper' : 'text-paper/40'}`}
            >
              <span>{item.ground}</span>
              <span className="tracking-[0.2em]">{item.indicator}</span>
            </li>
          ))}
        </ol>
        {placed < SHEET_MESSAGES.length && (
          <button
            type="button"
            onClick={() => {
              setPlaced(placed + 1)
              setMessage(null)
            }}
            className="btn-primary w-full px-4 py-2"
          >
            Poser la feuille suivante
          </button>
        )}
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
