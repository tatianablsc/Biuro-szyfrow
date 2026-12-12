import { useEffect, useReducer, useState } from 'react'
import { isLetter } from './enigma/alphabet'
import { createState, enigmaReducer } from './machine/enigmaReducer'
import { EnigmaMachine } from './machine/EnigmaMachine'
import { DEFAULT_PRESET } from './machine/presets'
import { SignalPath } from './machine/SignalPath'

const PIONEERS = ['Marian Rejewski', 'Jerzy Różycki', 'Henryk Zygalski']

function App() {
  const [state, dispatch] = useReducer(enigmaReducer, undefined, () => createState(DEFAULT_PRESET.settings, DEFAULT_PRESET.positions))
  const [selectedSocket, setSelectedSocket] = useState<string | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey && isLetter(event.key)) {
        dispatch({ type: 'press', key: event.key.toUpperCase() })
      }
    }
    const onKeyUp = () => dispatch({ type: 'release' })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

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

  return (
    <div className="min-h-screen font-mono text-paper">
      <header className="border-b border-paper/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4 px-6 py-6">
          <div>
            <p className="text-xs tracking-[0.4em] text-polish-red uppercase">Warszawa · 1932</p>
            <h1 className="font-display mt-2 text-4xl tracking-widest">Biuro Szyfrów</h1>
          </div>
          <p className="max-w-md text-sm text-paper/70">Casse le code d&apos;Enigma comme les mathématiciens polonais.</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-6 py-8">
        <div className="mx-auto max-w-[760px]">
          <EnigmaMachine
            settings={state.settings}
            positions={state.positions}
            movement={state.movement}
            pressed={state.pressed}
            lit={state.pressed && state.trace ? state.trace.lamp : null}
            selectedSocket={selectedSocket}
            labelMode="letters"
            onPress={(letter) => dispatch({ type: 'press', key: letter })}
            onRelease={() => dispatch({ type: 'release' })}
            onRotate={(index, delta) => dispatch({ type: 'rotate', index, delta })}
            onSocket={onSocket}
          />
        </div>
        <SignalPath settings={state.settings} trace={state.trace} count={state.input.length} />
      </main>

      <footer className="border-t border-paper/10">
        <ul aria-label="Mathématiciens du Biuro Szyfrów" className="mx-auto flex max-w-5xl flex-wrap gap-3 px-6 py-6 text-sm text-paper/60">
          {PIONEERS.map((name) => (
            <li key={name} className="rounded border border-paper/20 px-3 py-1">
              {name}
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}

export default App
