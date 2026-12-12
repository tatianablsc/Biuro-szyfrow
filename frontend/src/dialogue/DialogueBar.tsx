import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { CHARACTERS, type CharacterId } from './characters'
import { Portrait } from './Portrait'
import { playVoiceBlip } from './voice'

export interface DialogueLine {
  speaker: CharacterId
  text: string
}

interface DialogueBarProps {
  lines: DialogueLine[]
  onDone: () => void
  sound?: boolean
  speed?: number
}

const DEFAULT_SPEED_MS = 32

export function DialogueBar({ lines, onDone, sound = true, speed = DEFAULT_SPEED_MS }: DialogueBarProps) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(0)
  const line = lines[index]
  const character = CHARACTERS[line.speaker]
  const typing = shown < line.text.length

  useEffect(() => {
    if (!typing) {
      return
    }
    const timer = window.setTimeout(() => {
      const next = line.text[shown]
      if (sound && shown % 2 === 0 && /\p{L}/u.test(next)) {
        playVoiceBlip(character.voice, next)
      }
      setShown(shown + 1)
    }, speed)
    return () => window.clearTimeout(timer)
  }, [typing, shown, line, character, sound, speed])

  const advance = useCallback(() => {
    if (typing) {
      setShown(line.text.length)
    } else if (index + 1 < lines.length) {
      setIndex(index + 1)
      setShown(0)
    } else {
      onDone()
    }
  }, [typing, line, index, lines.length, onDone])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [advance])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-5 pt-5 sm:px-10 sm:pt-9">
    <motion.div
      role="dialog"
      aria-label="Dialogue"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      onClick={advance}
      className="pointer-events-auto w-full max-w-4xl cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#18181b]/95 shadow-[0_24px_60px_rgb(0_0_0_/_0.7)] backdrop-blur"
    >
      <div aria-hidden="true" className="flex h-1">
        <span className="flex-1 bg-cream/90" />
        <span className="flex-1 bg-polish-red" />
      </div>
      <div className="flex gap-5 px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={character.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#e9dfc7] shadow-[0_0_0_3px_rgb(201_166_107_/_0.5),0_8px_18px_rgb(0_0_0_/_0.5)]"
          >
            <Portrait character={character} talking={typing} />
          </motion.div>
        </AnimatePresence>
        <div className="flex min-h-24 flex-1 flex-col">
          <p className="text-xs tracking-[0.3em] text-[#b9b9c2] uppercase">
            {character.name} <span className="text-cream/40 normal-case tracking-normal">· {character.role}</span>
          </p>
          <p className="font-display mt-2 text-lg leading-snug text-cream" aria-live="polite">
            {line.text.slice(0, shown)}
          </p>
          <p className="mt-auto self-end text-xs text-cream/40">
            {typing ? '' : index + 1 < lines.length ? 'Espace pour continuer ▸' : 'Espace pour terminer ▸'}
          </p>
        </div>
      </div>
    </motion.div>
    </div>
  )
}
