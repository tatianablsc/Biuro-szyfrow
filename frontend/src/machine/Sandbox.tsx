import { useEffect, useReducer, useState } from 'react'
import { isLetter } from '../enigma/alphabet'
import { positionsToLetters } from '../enigma/machine'
import { createState, enigmaReducer } from './enigmaReducer'
import { EnigmaMachine } from './EnigmaMachine'
import { HistoryNotes } from './HistoryNotes'
import { playKeySound } from './keySound'
import type { LabelMode } from './layout'
import { DEFAULT_PRESET, PRESETS, type Preset } from './presets'
import { SettingsPanel } from './SettingsPanel'
import { SignalPath } from './SignalPath'
import { Tape } from './Tape'

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
}

export function Sandbox() {
  const [state, dispatch] = useReducer(enigmaReducer, undefined, () => createState(DEFAULT_PRESET.settings, DEFAULT_PRESET.positions))
  const [selectedSocket, setSelectedSocket] = useState<string | null>(null)
  const [labelMode, setLabelMode] = useState<LabelMode>('letters')
  const [sound, setSound] = useState(true)
  const [challenge, setChallenge] = useState<Preset | null>(null)

  const press = (letter: string) => {
    if (sound) {
      playKeySound()
    }
    dispatch({ type: 'press', key: letter })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target) || !isLetter(event.key)) {
        return
      }
      event.preventDefault()
      if (sound) {
        playKeySound()
      }
      dispatch({ type: 'press', key: event.key.toUpperCase() })
    }
    const onKeyUp = () => dispatch({ type: 'release' })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onKeyUp)
    }
  }, [sound])

  const onSocket = (letter: string) => {
    if (state.settings.plugboard.some((pair) => pair.includes(letter))) {
      dispatch({ type: 'unplug', letter })
      setSelectedSocket(null)
    } else if (selectedSocket === null) {
      setSelectedSocket(letter)
    } else if (selectedSocket === letter) {
      setSelectedSocket(null)
    } else {
      dispatch({ type: 'plug', a: selectedSocket, b: letter })
      setSelectedSocket(null)
    }
  }

  const lit = state.pressed && state.trace ? state.trace.lamp : null

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              title={preset.description}
              onClick={() => {
                dispatch({ type: 'load', settings: preset.settings, positions: preset.positions })
                setSelectedSocket(null)
                setChallenge(preset.ciphertext ? preset : null)
              }}
              className="rounded-full border border-paper/25 px-3 py-1 hover:border-paper/60"
            >
              {preset.name}
            </button>
          ))}
          <span className="mx-1 h-5 w-px bg-paper/20" />
          <button
            type="button"
            aria-pressed={labelMode === 'numbers'}
            onClick={() => setLabelMode(labelMode === 'letters' ? 'numbers' : 'letters')}
            className="rounded-full border border-paper/25 px-3 py-1 hover:border-paper/60 aria-pressed:border-polish-red"
          >
            {labelMode === 'letters' ? 'Rotors : A–Z' : 'Rotors : 01–26'}
          </button>
          <button
            type="button"
            aria-pressed={sound}
            onClick={() => setSound(!sound)}
            className="rounded-full border border-paper/25 px-3 py-1 hover:border-paper/60"
          >
            {sound ? 'Son : oui' : 'Son : non'}
          </button>
        </div>

        {challenge && (
          <div className="space-y-3 rounded border border-polish-red/50 bg-polish-red/10 px-4 py-3 text-sm leading-relaxed">
            <p>Le manuel de 1930 donne ce message chiffré avec le réglage que tu viens de charger :</p>
            <p className="tracking-[0.2em] text-paper">{challenge.ciphertext}</p>
            <p className="text-paper/60">
              Enigma est réciproque : avec le même réglage, taper le texte chiffré redonne le texte clair. Tape-le lettre par lettre ou fais-le
              passer d’un coup.
            </p>
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'typeText', text: challenge.ciphertext ?? '' })
                setChallenge(null)
              }}
              className="rounded bg-polish-red px-3 py-1.5 text-white hover:brightness-110"
            >
              Faire passer le message dans la machine
            </button>
          </div>
        )}

        <div className="mx-auto max-w-[760px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
          <EnigmaMachine
            settings={state.settings}
            positions={state.positions}
            movement={state.movement}
            pressed={state.pressed}
            lit={lit}
            selectedSocket={selectedSocket}
            labelMode={labelMode}
            onPress={press}
            onRelease={() => dispatch({ type: 'release' })}
            onRotate={(index, delta) => dispatch({ type: 'rotate', index, delta })}
            onSocket={onSocket}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {state.trace ? `Touche ${state.trace.key}, lampe ${state.trace.lamp}, rotors en ${positionsToLetters(state.positions)}` : ''}
        </p>

        <section aria-labelledby="signal-title" className="space-y-3 rounded-xl border border-paper/10 bg-black/25 p-4">
          <h2 id="signal-title" className="font-display text-xl tracking-wide">
            Le trajet du courant
          </h2>
          <SignalPath settings={state.settings} trace={state.trace} count={state.input.length} />
          {state.trace && (
            <p className="text-sm leading-relaxed text-paper/75">
              La touche <strong className="text-[#f0b429]">{state.trace.key}</strong> envoie le courant vers la gauche à travers les trois
              rotors. Le réflecteur le renvoie par un autre fil, il repasse dans les rotors en sens inverse et allume la lampe{' '}
              <strong className="text-[#4fb3d9]">{state.trace.lamp}</strong>. Comme le chemin de retour est toujours différent du chemin
              d’aller, la lampe ne peut jamais être {state.trace.key}.
            </p>
          )}
        </section>
      </div>

      <aside className="space-y-8 rounded-xl border border-paper/10 bg-black/20 p-5 xl:self-start">
        <Tape input={state.input} output={state.output} startPositions={state.startPositions} dispatch={dispatch} />
        <SettingsPanel settings={state.settings} labelMode={labelMode} dispatch={dispatch} />
      </aside>

      <div className="xl:col-span-2">
        <HistoryNotes />
      </div>
    </div>
  )
}
