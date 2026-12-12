import { motion } from 'motion/react'
import { useState } from 'react'
import type { StoryPuzzle } from '../puzzles/types'
import { Stamp } from '../ui/Stamp'

interface PuzzleViewProps {
  puzzle: StoryPuzzle
  number: number
  solved: boolean
  hasNext: boolean
  onSolved: () => void
  onNext: () => void
  onBack: () => void
}

const NOTE_TILTS = [-1.5, 1.2, -0.8, 1.6]

export function PuzzleView({ puzzle, number, solved, hasNext, onSolved, onNext, onBack }: PuzzleViewProps) {
  const [hintsShown, setHintsShown] = useState(0)

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      aria-label={`Énigme ${number} : ${puzzle.title}`}
      className="space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="chip">Énigme {number}</span>
          <h3 className="font-display mt-2 text-3xl text-paper">{puzzle.title}</h3>
        </div>
        <div className="flex gap-2">
          {hintsShown < puzzle.hints.length && (
            <button type="button" onClick={() => setHintsShown(hintsShown + 1)} className="btn-ghost">
              Demander un indice ({hintsShown}/{puzzle.hints.length})
            </button>
          )}
          <button type="button" onClick={onBack} className="btn-ghost">
            Retour au chapitre
          </button>
        </div>
      </div>

      <div className="paper relative px-6 py-5">
        <p className="text-[0.7rem] tracking-[0.3em] text-ink/50 uppercase">Consigne</p>
        <p className="font-display mt-2 leading-relaxed">{puzzle.instructions}</p>
        {solved && <Stamp text="Rozszyfrowano" color="green" rotate={-8} animated sound className="absolute right-5 -bottom-4 bg-[#19191c]" />}
      </div>

      {hintsShown > 0 && (
        <ul className="flex flex-wrap gap-4">
          {puzzle.hints.slice(0, hintsShown).map((hint, index) => (
            <motion.li
              key={hint}
              initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: NOTE_TILTS[index % NOTE_TILTS.length] }}
              className="w-64 rounded-xl border-l-4 border-polish-red bg-[#222226] px-4 py-3 text-ink shadow-[0_10px_22px_rgb(0_0_0_/_0.4)]"
            >
              <span className="block text-[0.65rem] tracking-[0.2em] text-ink/50 uppercase">Indice {index + 1}</span>
              <span className="font-hand block text-xl leading-tight">{hint}</span>
            </motion.li>
          ))}
        </ul>
      )}

      <div className="desk p-4 sm:p-6">{puzzle.render({ onSolved })}</div>

      {solved && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="card flex flex-wrap items-center justify-between gap-3 border-[#3f7a3a]/50 px-5 py-4"
        >
          <p className="font-display flex items-center gap-3 text-lg text-[#7cc074]">
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-[#3f7a3a] text-sm text-white">
              ✓
            </span>
            Énigme résolue.
          </p>
          <button type="button" onClick={hasNext ? onNext : onBack} className="btn-primary px-5 py-2.5">
            {hasNext ? 'Énigme suivante' : 'Retour au chapitre'}
            <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      )}

      {puzzle.note && <p className="px-1 text-xs leading-relaxed text-paper/50">{puzzle.note}</p>}
    </motion.section>
  )
}
