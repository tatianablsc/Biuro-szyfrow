import { useState } from 'react'
import { DialogueBar, type DialogueLine } from '../dialogue/DialogueBar'
import type { ChapterInfo } from '../story/chapters'
import { CHAPTER_PUZZLES } from '../story/chapterPuzzles'
import { CHAPTER_INTROS } from '../story/dialogues'
import { loadSolved, saveSolved } from '../story/storyProgress'
import { PuzzleView } from './PuzzleView'

interface ChapterScreenProps {
  chapter: ChapterInfo
  onBack: () => void
}

export function ChapterScreen({ chapter, onBack }: ChapterScreenProps) {
  const intro = CHAPTER_INTROS[chapter.number]
  const puzzles = CHAPTER_PUZZLES[chapter.number] ?? []
  const [dialogue, setDialogue] = useState<DialogueLine[] | null>(intro ?? null)
  const [solved, setSolved] = useState<string[]>(loadSolved)
  const [open, setOpen] = useState<number | null>(null)

  const solve = (index: number) => {
    const puzzle = puzzles[index]
    const next = solved.includes(puzzle.id) ? solved : [...solved, puzzle.id]
    setSolved(next)
    saveSolved(next)
    setDialogue(puzzle.success)
  }

  const firstUnsolved = puzzles.findIndex((puzzle) => !solved.includes(puzzle.id))
  const done = puzzles.length > 0 && firstUnsolved === -1

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 pt-40 pb-12">
      {dialogue && <DialogueBar key={dialogue[0].text} lines={dialogue} onDone={() => setDialogue(null)} />}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.4em] text-polish-red uppercase">
            Chapitre {chapter.number} · {chapter.period}
          </p>
          <h2 className="font-display mt-2 text-4xl">{chapter.title}</h2>
        </div>
        <button type="button" onClick={onBack} className="text-sm text-paper/60 underline-offset-4 hover:underline">
          Chapitres
        </button>
      </div>

      {open !== null ? (
        <PuzzleView
          key={puzzles[open].id}
          puzzle={puzzles[open]}
          number={open + 1}
          solved={solved.includes(puzzles[open].id)}
          hasNext={open + 1 < puzzles.length}
          onSolved={() => solve(open)}
          onNext={() => setOpen(open + 1)}
          onBack={() => setOpen(null)}
        />
      ) : (
        <>
          <article aria-label="Document d'archive" className="border border-paper/20 bg-paper p-6 text-ink shadow-xl">
            <p className="text-xs tracking-[0.3em] text-ink/60 uppercase">Archives du Biuro Szyfrów</p>
            <p className="font-display mt-4 leading-relaxed">{chapter.historyMd}</p>
          </article>

          {puzzles.length > 0 ? (
            <ol aria-label="Énigmes du chapitre" className="grid gap-3">
              {puzzles.map((puzzle, index) => {
                const isSolved = solved.includes(puzzle.id)
                const locked = !isSolved && index > firstUnsolved
                return (
                  <li key={puzzle.id}>
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => setOpen(index)}
                      className="flex w-full items-center justify-between gap-4 border border-paper/20 bg-black/30 px-5 py-4 text-left transition-colors enabled:hover:border-polish-red disabled:opacity-40"
                    >
                      <span>
                        <span className="text-xs tracking-[0.3em] text-polish-red uppercase">Énigme {index + 1}</span>
                        <span className="font-display block text-xl">{puzzle.title}</span>
                      </span>
                      <span className="text-sm text-paper/60">{isSolved ? 'Résolue' : locked ? 'Verrouillée' : 'À faire'}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          ) : (
            <p className="text-sm text-paper/60">Les énigmes de ce chapitre arrivent bientôt.</p>
          )}

          {done && <p className="font-display text-xl text-[#f0b429]">Chapitre terminé. Bravo !</p>}

          {intro && (
            <button type="button" onClick={() => setDialogue(intro)} className="self-start text-sm text-paper/60 underline-offset-4 hover:underline">
              Revoir le dialogue
            </button>
          )}
          <p className="text-xs text-paper/40">
            Simplification pour le jeu : les dialogues sont imaginés. Les personnes et les faits qu&apos;ils racontent sont réels.
          </p>
        </>
      )}
    </div>
  )
}
