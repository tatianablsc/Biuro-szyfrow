import { mod } from '../enigma/alphabet'
import type { ReflectorName, RotorName } from '../enigma/components'
import {
  encipherText,
  normalizeText,
  pressKey,
  type MachineSettings,
  type Positions,
  type SignalTrace,
  type Triple,
} from '../enigma/machine'

export type Movement = -1 | 0 | 1

export interface EnigmaState {
  settings: MachineSettings
  positions: Positions
  startPositions: Positions
  movement: Triple<Movement>
  pressed: string | null
  trace: SignalTrace | null
  input: string
  output: string
}

export type EnigmaAction =
  | { type: 'press'; key: string }
  | { type: 'release' }
  | { type: 'rotate'; index: number; delta: 1 | -1 }
  | { type: 'setRotor'; index: number; rotor: RotorName }
  | { type: 'setRing'; index: number; ring: number }
  | { type: 'setReflector'; reflector: ReflectorName }
  | { type: 'plug'; a: string; b: string }
  | { type: 'unplug'; letter: string }
  | { type: 'setPlugboard'; pairs: string[] }
  | { type: 'typeText'; text: string }
  | { type: 'restart' }
  | { type: 'load'; settings: MachineSettings; positions: Positions }

const STILL: Triple<Movement> = [0, 0, 0]

export function createState(settings: MachineSettings, positions: Positions): EnigmaState {
  return {
    settings,
    positions,
    startPositions: positions,
    movement: STILL,
    pressed: null,
    trace: null,
    input: '',
    output: '',
  }
}

function movementBetween(before: Positions, after: Positions): Triple<Movement> {
  return before.map((value, index) => {
    const delta = mod(after[index] - value, 26)
    return delta === 0 ? 0 : delta === 25 ? -1 : 1
  }) as unknown as Triple<Movement>
}

function newMessage(state: EnigmaState, changes: Partial<EnigmaState>): EnigmaState {
  const positions = changes.positions ?? state.positions
  return {
    ...state,
    ...changes,
    positions,
    startPositions: positions,
    movement: changes.movement ?? STILL,
    pressed: null,
    trace: null,
    input: '',
    output: '',
  }
}

function replaceAt<T>(values: Triple<T>, index: number, value: T): Triple<T> {
  return values.map((current, i) => (i === index ? value : current)) as unknown as Triple<T>
}

export function enigmaReducer(state: EnigmaState, action: EnigmaAction): EnigmaState {
  switch (action.type) {
    case 'press': {
      if (state.pressed) {
        return state
      }
      const { positions, trace } = pressKey(state.settings, state.positions, action.key)
      return {
        ...state,
        positions,
        movement: movementBetween(state.positions, positions),
        pressed: trace.key,
        trace,
        input: state.input + trace.key,
        output: state.output + trace.lamp,
      }
    }
    case 'release':
      return state.pressed ? { ...state, pressed: null } : state
    case 'rotate': {
      const positions = replaceAt(state.positions, action.index, mod(state.positions[action.index] + action.delta, 26))
      return newMessage(state, { positions, movement: replaceAt(STILL, action.index, action.delta) })
    }
    case 'setRotor': {
      const current = state.settings.rotors
      const swapIndex = current.indexOf(action.rotor)
      const rotors = current.map((name, i) => {
        if (i === action.index) {
          return action.rotor
        }
        return i === swapIndex ? current[action.index] : name
      }) as unknown as Triple<RotorName>
      return newMessage(state, { settings: { ...state.settings, rotors } })
    }
    case 'setRing':
      return newMessage(state, {
        settings: { ...state.settings, rings: replaceAt(state.settings.rings, action.index, mod(action.ring, 26)) },
      })
    case 'setReflector':
      return newMessage(state, { settings: { ...state.settings, reflector: action.reflector } })
    case 'plug': {
      const plugboard = state.settings.plugboard.filter(
        (pair) => !pair.includes(action.a) && !pair.includes(action.b),
      )
      return newMessage(state, { settings: { ...state.settings, plugboard: [...plugboard, action.a + action.b] } })
    }
    case 'unplug':
      return newMessage(state, {
        settings: {
          ...state.settings,
          plugboard: state.settings.plugboard.filter((pair) => !pair.includes(action.letter)),
        },
      })
    case 'setPlugboard':
      return newMessage(state, { settings: { ...state.settings, plugboard: action.pairs } })
    case 'typeText': {
      const text = normalizeText(action.text)
      if (!text) {
        return state
      }
      const head = encipherText(state.settings, state.positions, text.slice(0, -1))
      const last = pressKey(state.settings, head.positions, text.slice(-1))
      return {
        ...state,
        positions: last.positions,
        movement: movementBetween(state.positions, last.positions),
        pressed: null,
        trace: last.trace,
        input: state.input + text,
        output: state.output + head.output + last.trace.lamp,
      }
    }
    case 'restart':
      return newMessage(state, {
        positions: state.startPositions,
        movement: movementBetween(state.positions, state.startPositions),
      })
    case 'load':
      return newMessage(state, { settings: action.settings, positions: action.positions })
  }
}

