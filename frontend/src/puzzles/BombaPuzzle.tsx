import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { Positions } from '../enigma/machine'
import { BOMBA_LETTER, BOMBA_MESSAGES, BOMBA_SIZE, BOMBA_STOP, createBomba, machineText, offsets, offsetText, parseOffset, positionText } from './chapter4Data'

const EXPECTED = offsets().map(offsetText)
import type { PuzzleProps } from './types'

const CHUNK = 400

type Run = { state: 'idle' } | { state: 'running'; index: number; stops: number[] } | { state: 'done'; stops: number[]; correct: boolean }

export function BombaPuzzle({ onSolved }: PuzzleProps) {
  const [letter, setLetter] = useState('')
  const [second, setSecond] = useState('')
  const [third, setThird] = useState('')
  const parsed = [parseOffset(second), parseOffset(third)]
  const shifts: Positions[] = [[0, 0, 0], parsed[0] ?? [0, 0, 0], parsed[1] ?? [0, 0, 0]]
  const ready = /^[A-Z]$/.test(letter) && parsed.every((value) => value !== null)
  const [run, setRun] = useState<Run>({ state: 'idle' })
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
    }
  }, [])

  const start = () => {
    if (!ready) {
      return
    }
    const chosen = letter.toUpperCase()
    const used = shifts
    const scan = createBomba(chosen, used)
    const stops: number[] = []
    const step = (from: number) => {
      const to = Math.min(from + CHUNK, BOMBA_SIZE)
      stops.push(...scan(from, to))
      if (to < BOMBA_SIZE) {
        setRun({ state: 'running', index: to, stops: [...stops] })
        timer.current = window.setTimeout(() => step(to), 0)
      } else {
        const correct = chosen === BOMBA_LETTER && used.map(offsetText).join() === EXPECTED.join() && stops.map(positionText).includes(BOMBA_STOP)
        setRun({ state: 'done', stops: [...stops], correct })
        if (correct) {
          onSolved()
        }
      }
    }
    setRun({ state: 'running', index: 0, stops: [] })
    timer.current = window.setTimeout(() => step(0), 0)
  }

  const running = run.state === 'running'
  const shownIndex = run.state === 'running' ? Math.max(run.index - 1, 0) : run.state === 'done' && run.stops.length > 0 ? run.stops[0] : 0
  const progress = run.state === 'running' ? run.index / BOMBA_SIZE : run.state === 'done' ? 1 : 0
  const stops = run.state === 'idle' ? [] : run.stops

  return (
    <div className="space-y-5">
      <ul className="grid gap-3 sm:grid-cols-3">
        {BOMBA_MESSAGES.map((item, index) => (
          <li key={item.indicator} className="card px-4 py-3">
            <p className="text-[0.65rem] tracking-[0.25em] text-paper/45 uppercase">
              Message {index + 1} · clair {item.ground}
            </p>
            <p className="mt-1 font-mono text-xl tracking-[0.3em]">{item.indicator}</p>
          </li>
        ))}
      </ul>

      <div className="panel flex flex-wrap items-center justify-center gap-6 p-6">
        {[0, 1, 2].map((machine) => (
          <div key={machine} className="flex flex-col items-center gap-2">
            <div className="flex gap-1.5">
              {machineText(shownIndex, shifts[machine]).split('').map((value, slot) => (
                <motion.span
                  key={slot}
                  animate={running ? { rotateX: [0, 360] } : { rotateX: 0 }}
                  transition={running ? { duration: 0.4 + slot * 0.2, repeat: Infinity, ease: 'linear' } : {}}
                  className="font-display grid h-12 w-10 place-items-center rounded-lg bg-gradient-to-b from-[#e8e4dc] to-[#b9b4aa] text-2xl text-[#141417] shadow-[inset_0_-3px_0_rgb(0_0_0_/_0.25)]"
                >
                  {value}
                </motion.span>
              ))}
            </div>
            <span className="text-[0.65rem] tracking-[0.25em] text-paper/45 uppercase">Enigma {machine + 1}</span>
          </div>
        ))}
        <div className="w-full">
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-[#6d1023] to-[#c0304d]" style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="mt-2 text-center text-xs text-paper/50">
            {run.state === 'idle' && 'La bomba attend ses réglages.'}
            {run.state === 'running' && `Position ${run.index} sur ${BOMBA_SIZE}`}
            {run.state === 'done' && `${BOMBA_SIZE} positions testées`}
          </p>
        </div>
      </div>

      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          start()
        }}
      >
        <label className="flex flex-col gap-1 text-sm text-paper/70">
          Lettre des femelles
          <input
            value={letter}
            maxLength={1}
            disabled={running}
            onChange={(event) => setLetter(event.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            className="field w-24 px-3 py-2 text-center text-lg tracking-[0.2em] uppercase"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-paper/70">
          Écart de la machine 2
          <input
            value={second}
            maxLength={3}
            disabled={running}
            onChange={(event) => setSecond(event.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            className="field w-32 px-3 py-2 text-center text-lg tracking-[0.2em] uppercase"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-paper/70">
          Écart de la machine 3
          <input
            value={third}
            maxLength={3}
            disabled={running}
            onChange={(event) => setThird(event.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            className="field w-32 px-3 py-2 text-center text-lg tracking-[0.2em] uppercase"
          />
        </label>
        <button type="submit" disabled={running || !ready} className="btn-primary px-5 py-2">
          Lancer la bomba
        </button>
      </form>

      {run.state === 'done' && (
        <div role="status" className="text-sm">
          {run.correct ? (
            <p className="text-[#7cc074]">
              La bomba s&apos;arrête en <strong className="tracking-[0.3em]">{stops.map(positionText).join(', ')}</strong>.
            </p>
          ) : stops.length === 0 ? (
            <p className="text-[#e0607a]">Aucun arrêt : avec ces réglages, aucune position ne convient aux trois messages.</p>
          ) : (
            <p className="text-[#e0607a]">
              La bomba s&apos;arrête {stops.length > 1 ? `${stops.length} fois` : `en ${positionText(stops[0])}`}, mais ce réglage ne déchiffre rien. Vérifie la lettre et les écarts.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
