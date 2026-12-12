import { motion } from 'motion/react'
import { useState } from 'react'
import type { DialogueLine } from '../dialogue/DialogueBar'
import { CHARACTERS } from '../dialogue/characters'
import { Portrait } from '../dialogue/Portrait'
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
  onHint: (line: DialogueLine) => void
}

export function PuzzleView({ puzzle, number, solved, hasNext, onSolved, onNext, onBack, onHint }: PuzzleViewProps) {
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
            <button type="button" onClick={(event) => {
                event.currentTarget.blur()
                onHint(puzzle.hints[hintsShown])
                setHintsShown(hintsShown + 1)
              }} className="btn-ghost">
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
        <section aria-label="Carnet d'indices" className="card px-4 py-3">
          <p className="px-1 pb-2 text-[0.65rem] tracking-[0.3em] text-paper/50 uppercase">Carnet d&apos;indices</p>
          <ol className="space-y-2">
            {puzzle.hints.slice(0, hintsShown).map((hint, index) => {
              const character = CHARACTERS[hint.speaker]
              return (
                <motion.li
                  key={hint.text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-3 rounded-xl bg-ink/[0.04] px-3 py-2.5"
                >
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-polish-red/50">
                    <Portrait character={character} talking={false} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.65rem] tracking-[0.2em] text-paper/50 uppercase">
                      Indice {index + 1} · {character.name}
                    </span>
                    <span className="block text-sm leading-relaxed text-paper/90">{hint.text}</span>
                  </span>
                </motion.li>
              )
            })}
          </ol>
        </section>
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
