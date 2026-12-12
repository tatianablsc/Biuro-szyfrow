import { motion } from 'motion/react'
import type { ChapterInfo } from '../story/chapters'
import { PLAYABLE_CHAPTERS } from '../story/chapters'

interface ChapterSelectProps {
  chapters: ChapterInfo[]
  onOpen: (chapter: ChapterInfo) => void
  onBack: () => void
}

export function ChapterSelect({ chapters, onOpen, onBack }: ChapterSelectProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-12">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-4xl tracking-widest">Mode histoire</h2>
        <button type="button" onClick={onBack} className="text-sm text-paper/60 underline-offset-4 hover:underline">
          Retour au menu
        </button>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((chapter, index) => {
          const playable = PLAYABLE_CHAPTERS.includes(chapter.number)
          return (
            <motion.li
              key={chapter.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <button
                type="button"
                disabled={!playable}
                onClick={() => onOpen(chapter)}
                aria-label={`Chapitre ${chapter.number} : ${chapter.title}${playable ? '' : ' (bientôt)'}`}
                className="flex h-full w-full flex-col gap-2 border border-paper/20 bg-black/30 p-5 text-left transition-colors enabled:hover:border-polish-red disabled:opacity-40"
              >
                <span className="text-xs tracking-[0.4em] text-polish-red uppercase">Chapitre {chapter.number}</span>
                <span className="font-display text-2xl">{chapter.title}</span>
                <span className="text-sm text-paper/60">{chapter.period}</span>
                {!playable && <span className="mt-auto text-xs text-paper/50 uppercase">Bientôt</span>}
              </button>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
