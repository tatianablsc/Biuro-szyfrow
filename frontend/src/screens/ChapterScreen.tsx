import { useState } from 'react'
import { DialogueBar } from '../dialogue/DialogueBar'
import type { ChapterInfo } from '../story/chapters'
import { CHAPTER_INTROS } from '../story/dialogues'

interface ChapterScreenProps {
  chapter: ChapterInfo
  onBack: () => void
}

export function ChapterScreen({ chapter, onBack }: ChapterScreenProps) {
  const intro = CHAPTER_INTROS[chapter.number]
  const [talking, setTalking] = useState(Boolean(intro))

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-6 pt-40 pb-12">
      {talking && intro && <DialogueBar lines={intro} onDone={() => setTalking(false)} />}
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
      <article aria-label="Document d'archive" className="border border-paper/20 bg-paper p-6 text-ink shadow-xl">
        <p className="text-xs tracking-[0.3em] text-ink/60 uppercase">Archives du Biuro Szyfrów</p>
        <p className="font-display mt-4 leading-relaxed">{chapter.historyMd}</p>
      </article>
      {!talking && intro && (
        <button type="button" onClick={() => setTalking(true)} className="self-start text-sm text-paper/60 underline-offset-4 hover:underline">
          Revoir le dialogue
        </button>
      )}
      <p className="text-sm text-paper/60">Les énigmes de ce chapitre arrivent bientôt.</p>
      <p className="text-xs text-paper/40">
        Simplification pour le jeu : les dialogues sont imaginés. Les personnes et les faits qu&apos;ils racontent sont réels.
      </p>
    </div>
  )
}
