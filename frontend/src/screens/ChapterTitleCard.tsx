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
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-6 overflow-hidden bg-black px-6 text-center"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.35, 0.45] }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_220_160_/_0.13),transparent_60%)]"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute top-1/2 h-px w-2/3 -translate-y-32 bg-cream/20"
      />
      <motion.p
        initial={{ opacity: 0, letterSpacing: '0.1em', filter: 'blur(6px)' }}
        animate={{ opacity: 1, letterSpacing: '0.35em', filter: 'blur(0px)' }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="font-display flicker relative text-6xl text-cream uppercase sm:text-8xl"
      >
        Chapitre {chapter.number}
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="relative">
        <p className="font-display text-3xl text-polish-red">{chapter.title}</p>
        <p className="mt-2 text-sm tracking-[0.3em] text-cream/60 uppercase">{chapter.period}</p>
      </motion.div>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
        className="absolute top-1/2 h-px w-2/3 translate-y-32 bg-cream/20"
      />
      {ready && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 text-xs tracking-[0.3em] text-cream/50 uppercase"
        >
          Appuie sur une touche pour continuer
        </motion.p>
      )}
    </div>
  )
}
