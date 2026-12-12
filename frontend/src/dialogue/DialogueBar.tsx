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
    <motion.div
      role="dialog"
      aria-label="Dialogue"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      onClick={advance}
      className="fixed inset-x-0 top-0 z-40 cursor-pointer border-b-2 border-polish-red bg-black/90 shadow-2xl"
    >
      <div className="mx-auto flex max-w-5xl gap-4 px-4 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={character.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="h-24 w-24 shrink-0 overflow-hidden border border-paper/30"
          >
            <Portrait character={character} talking={typing} />
          </motion.div>
        </AnimatePresence>
        <div className="flex min-h-24 flex-1 flex-col">
          <p className="text-xs tracking-[0.3em] text-polish-red uppercase">
            {character.name} <span className="text-paper/40 normal-case tracking-normal">· {character.role}</span>
          </p>
          <p className="font-display mt-2 text-lg leading-snug text-paper" aria-live="polite">
            {line.text.slice(0, shown)}
          </p>
          <p className="mt-auto self-end text-xs text-paper/40">
            {typing ? '' : index + 1 < lines.length ? 'Espace pour continuer ▸' : 'Espace pour terminer ▸'}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
