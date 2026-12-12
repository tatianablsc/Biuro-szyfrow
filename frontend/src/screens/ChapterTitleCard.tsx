import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import type { ChapterInfo } from '../story/chapters'

interface ChapterTitleCardProps {
  chapter: ChapterInfo
  onContinue: () => void
}

const READY_DELAY_MS = 1200

export function ChapterTitleCard({ chapter, onContinue }: ChapterTitleCardProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), READY_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!ready) {
      return
    }
    const onKeyDown = () => onContinue()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [ready, onContinue])

  return (
    <div
      role="dialog"
      aria-label={`Chapitre ${chapter.number}`}
      onClick={() => ready && onContinue()}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-6 bg-black px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        animate={{ opacity: 1, letterSpacing: '0.35em' }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="font-display text-6xl text-paper uppercase sm:text-8xl"
      >
        Chapitre {chapter.number}
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
        <p className="font-display text-3xl text-polish-red">{chapter.title}</p>
        <p className="mt-2 text-sm tracking-[0.3em] text-paper/60 uppercase">{chapter.period}</p>
      </motion.div>
      {ready && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 text-xs tracking-[0.3em] text-paper/50 uppercase"
        >
          Appuie sur une touche pour continuer
        </motion.p>
      )}
    </div>
  )
}
