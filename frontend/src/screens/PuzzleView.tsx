import { useState } from 'react'
import type { StoryPuzzle } from '../puzzles/types'

interface PuzzleViewProps {
  puzzle: StoryPuzzle
  number: number
  onSolved: () => void
  onBack: () => void
}

export function PuzzleView({ puzzle, number, onSolved, onBack }: PuzzleViewProps) {
  const [hintsShown, setHintsShown] = useState(0)

  return (
    <section aria-label={`Énigme ${number} : ${puzzle.title}`} className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.4em] text-polish-red uppercase">Énigme {number}</p>
          <h3 className="font-display mt-1 text-3xl">{puzzle.title}</h3>
        </div>
        <button type="button" onClick={onBack} className="text-sm text-paper/60 underline-offset-4 hover:underline">
          Retour au chapitre
        </button>
      </div>
      <p className="leading-relaxed text-paper/80">{puzzle.instructions}</p>
      {puzzle.render({ onSolved })}
      <div className="space-y-2 border-t border-paper/10 pt-4">
        {puzzle.hints.slice(0, hintsShown).map((hint, index) => (
          <p key={hint} className="text-sm text-[#f0b429]">
            Indice {index + 1} : {hint}
          </p>
        ))}
        {hintsShown < puzzle.hints.length && (
          <button type="button" onClick={() => setHintsShown(hintsShown + 1)} className="text-sm text-paper/60 underline">
            Demander un indice ({hintsShown}/{puzzle.hints.length})
          </button>
        )}
        {puzzle.note && <p className="text-xs text-paper/40">{puzzle.note}</p>}
      </div>
    </section>
  )
}
