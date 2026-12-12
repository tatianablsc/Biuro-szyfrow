import { motion } from 'motion/react'
import { useState } from 'react'
import { DialogueBar, type DialogueLine } from '../dialogue/DialogueBar'
import type { ChapterInfo } from '../story/chapters'
import { CHAPTER_PUZZLES } from '../story/chapterPuzzles'
import { CHAPTER_INTROS } from '../story/dialogues'
import { loadSolved, saveSolved } from '../story/storyProgress'
import { GameFrame } from '../ui/GameFrame'
import { playKeyClick } from '../ui/sounds'
import { Stamp } from '../ui/Stamp'
import { PuzzleView } from './PuzzleView'

interface ChapterScreenProps {
  chapter: ChapterInfo
  onBack: () => void
}

function StatusIcon({ state }: { state: 'solved' | 'locked' | 'open' }) {
  if (state === 'solved') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    )
  }
  if (state === 'locked') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
        <rect x="5" y="11" width="14" height="10" rx="2.5" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    )
  }
  return <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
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
  const count = puzzles.filter((puzzle) => solved.includes(puzzle.id)).length

  return (
    <GameFrame
      eyebrow={`Chapitre ${chapter.number} · ${chapter.period}`}
      title={chapter.title}
      actions={
        <button type="button" onClick={onBack} className="btn-ghost">
          Chapitres
        </button>
      }
    >
      {dialogue && <DialogueBar key={dialogue[0].text} lines={dialogue} onDone={() => setDialogue(null)} />}
      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="space-y-4 lg:sticky lg:top-0 lg:self-start">
          <div className="card p-4">
            <div className="flex items-center justify-between px-2 pb-3">
              <p className="text-xs tracking-[0.3em] text-paper/60 uppercase">Énigmes</p>
              <p className="text-xs text-paper/60">
                {count}/{puzzles.length}
              </p>
            </div>
            <div className="mx-2 mb-4 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#e0607a] to-polish-red"
                initial={false}
                animate={{ width: `${puzzles.length === 0 ? 0 : (count / puzzles.length) * 100}%` }}
              />
            </div>
            {puzzles.length > 0 ? (
              <ol aria-label="Énigmes du chapitre" className="space-y-1.5">
                {puzzles.map((puzzle, index) => {
                  const isSolved = solved.includes(puzzle.id)
                  const locked = !isSolved && index > firstUnsolved
                  const active = open === index
                  return (
                    <li key={puzzle.id}>
                      <button
                        type="button"
                        disabled={locked}
                        onMouseEnter={() => !locked && playKeyClick()}
                        onClick={() => setOpen(index)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          active ? 'bg-polish-red/20 ring-1 ring-polish-red/50' : 'enabled:hover:bg-ink/[0.06]'
                        }`}
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${
                            isSolved ? 'bg-[#3f7a3a] text-white' : active ? 'bg-polish-red text-white' : 'bg-ink/10 text-paper/70'
                          }`}
                        >
                          {isSolved ? <StatusIcon state="solved" /> : index + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.65rem] tracking-[0.25em] text-paper/45 uppercase">Énigme {index + 1}</span>
                          <span className="font-display block leading-snug text-paper">{puzzle.title}</span>
                        </span>
                        <span className="sr-only">{isSolved ? 'Résolue' : locked ? 'Verrouillée' : 'À faire'}</span>
                        {locked && (
                          <span className="text-paper/50">
                            <StatusIcon state="locked" />
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ol>
            ) : (
              <p className="px-2 text-sm text-paper/60">Les énigmes de ce chapitre arrivent bientôt.</p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {open !== null && (
              <button type="button" onClick={() => setOpen(null)} className="btn-ghost">
                Dossier du chapitre
              </button>
            )}
            {intro && (
              <button type="button" onClick={() => setDialogue(intro)} className="btn-ghost">
                Revoir le dialogue
              </button>
            )}
          </div>
          <p className="px-1 text-xs leading-relaxed text-paper/45">
            Simplification pour le jeu : les dialogues sont imaginés. Les personnes et les faits qu&apos;ils racontent sont réels.
          </p>
        </aside>

        <main className="min-w-0">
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
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <article aria-label="Document d'archive" className="paper relative overflow-hidden px-7 pt-7 pb-8 sm:px-10">
                <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-4">
                  <div>
                    <p className="text-xs tracking-[0.3em] text-ink/55 uppercase">Archives du Biuro Szyfrów</p>
                    <p className="mt-1 text-xs text-ink/45">
                      Dossier n° {chapter.number} · {chapter.period}
                    </p>
                  </div>
                  <Stamp text="Tajne" rotate={8} className="shrink-0" />
                </div>
                <p className="font-display mt-6 text-lg leading-relaxed">{chapter.historyMd}</p>
              </article>

              {done ? (
                <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
                  <p className="font-display text-xl text-[#f0b429]">Chapitre terminé. Bravo !</p>
                  <Stamp text="Rozwiązane" color="green" rotate={-6} animated sound className="" />
                </div>
              ) : (
                puzzles.length > 0 && (
                  <button type="button" onClick={() => setOpen(firstUnsolved)} className="btn-primary px-6 py-3 text-lg">
                    {count === 0 ? 'Commencer' : 'Reprendre'} : énigme {firstUnsolved + 1} →
                  </button>
                )
              )}
            </motion.div>
          )}
        </main>
      </div>
    </GameFrame>
  )
}
