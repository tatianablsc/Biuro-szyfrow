import { motion } from 'motion/react'
import { CHAPTER_PUZZLES } from '../story/chapterPuzzles'
import type { ChapterInfo } from '../story/chapters'
import { PLAYABLE_CHAPTERS } from '../story/chapters'
import { loadSolved } from '../story/storyProgress'
import { playKeyClick } from '../ui/sounds'
import { Stamp } from '../ui/Stamp'

interface ChapterSelectProps {
  chapters: ChapterInfo[]
  onOpen: (chapter: ChapterInfo) => void
}

function ProgressRing({ value, total }: { value: number; total: number }) {
  const ratio = total === 0 ? 0 : value / total
  const length = 2 * Math.PI * 18
  return (
    <svg aria-hidden="true" viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
      <circle cx={22} cy={22} r={18} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth={4} />
      <circle
        cx={22}
        cy={22}
        r={18}
        fill="none"
        stroke="#e0607a"
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={`${length * ratio} ${length}`}
      />
    </svg>
  )
}

export function ChapterSelect({ chapters, onOpen }: ChapterSelectProps) {
  const solved = loadSolved()

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10">
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-paper/65">
        Chaque dossier raconte une étape du travail du Biuro Szyfrów. Les énigmes s&apos;ouvrent dans l&apos;ordre. Les dialogues sont imaginés, mais les personnes et les faits qu&apos;ils racontent sont réels.
      </p>
      <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {chapters.map((chapter, index) => {
          const playable = PLAYABLE_CHAPTERS.includes(chapter.number)
          const puzzles = CHAPTER_PUZZLES[chapter.number] ?? []
          const count = puzzles.filter((puzzle) => solved.includes(puzzle.id)).length
          const complete = puzzles.length > 0 && count === puzzles.length
          return (
            <motion.li
              key={chapter.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
            >
              <button
                type="button"
                disabled={!playable}
                onMouseEnter={() => playable && playKeyClick()}
                onClick={() => onOpen(chapter)}
                aria-label={`Chapitre ${chapter.number} : ${chapter.title}${playable ? '' : ' (bientôt)'}`}
                className="card group relative flex h-full min-h-56 w-full flex-col overflow-hidden p-6 text-left transition-all duration-200 enabled:hover:-translate-y-1 enabled:hover:border-[#e0607a]/40 enabled:hover:shadow-[0_20px_40px_rgb(0_0_0_/_0.5)] disabled:cursor-not-allowed"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute -right-3 -bottom-10 text-[9rem] leading-none text-ink/[0.04] transition-colors group-enabled:group-hover:text-polish-red/10"
                >
                  {chapter.number}
                </span>
                <span className="flex items-start justify-between gap-3">
                  <span className="chip">Teczka {chapter.number}</span>
                  {playable && puzzles.length > 0 && (
                    <span className="relative grid place-items-center">
                      <ProgressRing value={count} total={puzzles.length} />
                      <span className="absolute text-[0.65rem] text-paper/80">
                        {count}/{puzzles.length}
                      </span>
                    </span>
                  )}
                  {!playable && (
                    <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 text-paper/40">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <rect x="5" y="11" width="14" height="10" rx="2.5" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className={`font-display mt-5 text-2xl ${playable ? 'text-paper' : 'text-paper/40'}`}>{chapter.title}</span>
                <span className={`mt-1 text-sm ${playable ? 'text-paper/60' : 'text-paper/30'}`}>{chapter.period}</span>
                <span className="mt-auto flex items-center justify-between pt-6">
                  <span className={`text-xs tracking-[0.2em] uppercase ${playable ? 'text-[#e0607a]' : 'text-paper/30'}`}>
                    {playable ? (complete ? 'Terminé' : count > 0 ? 'Continuer' : 'Commencer') : 'Bientôt'}
                  </span>
                  {playable && (
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 place-items-center rounded-full bg-ink/10 text-paper transition-colors group-hover:bg-polish-red"
                    >
                      →
                    </span>
                  )}
                </span>
                {complete && <Stamp text="Rozwiązane" color="green" rotate={-10} className="absolute right-16 bottom-5" />}
              </button>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
