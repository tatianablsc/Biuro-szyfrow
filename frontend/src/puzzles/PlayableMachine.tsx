import { useEffect, useReducer } from 'react'
import { isLetter } from '../enigma/alphabet'
import { groupByFive, type MachineSettings, type Positions } from '../enigma/machine'
import { EnigmaMachine } from '../machine/EnigmaMachine'
import { createState, enigmaReducer } from '../machine/enigmaReducer'
import { playKeySound } from '../machine/keySound'

interface PlayableMachineProps {
  settings: MachineSettings
  positions: Positions
}

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

export function PlayableMachine({ settings, positions }: PlayableMachineProps) {
  const [state, dispatch] = useReducer(enigmaReducer, undefined, () => createState(settings, positions))

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target) || !isLetter(event.key)) {
        return
      }
      event.preventDefault()
      playKeySound()
      dispatch({ type: 'press', key: event.key.toUpperCase() })
    }
    const onKeyUp = () => dispatch({ type: 'release' })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const lit = state.pressed && state.trace ? state.trace.lamp : null

  return (
    <div className="space-y-3">
      <div className="mx-auto max-w-[560px]">
        <EnigmaMachine
          settings={state.settings}
          positions={state.positions}
          movement={state.movement}
          pressed={state.pressed}
          lit={lit}
          selectedSocket={null}
          labelMode="letters"
          onPress={(letter) => {
            playKeySound()
            dispatch({ type: 'press', key: letter })
          }}
          onRelease={() => dispatch({ type: 'release' })}
          onRotate={(index, delta) => dispatch({ type: 'rotate', index, delta })}
          onSocket={() => {}}
        />
      </div>
      <div className="grid gap-1 border border-paper/15 bg-black/30 p-3 text-sm">
        <p className="text-paper/60">
          Touches : <span className="tracking-[0.2em] text-paper">{groupByFive(state.input)}</span>
        </p>
        <p className="text-paper/60">
          Lampes : <span data-testid="machine-output" className="tracking-[0.2em] text-[#f0b429]">{groupByFive(state.output)}</span>
        </p>
        <button type="button" onClick={() => dispatch({ type: 'restart' })} className="justify-self-start text-xs text-paper/50 underline">
          Effacer la bande et revenir à la position de départ
        </button>
      </div>
    </div>
  )
}
