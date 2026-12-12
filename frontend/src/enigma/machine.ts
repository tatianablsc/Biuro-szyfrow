import { ALPHABET, mod, toIndex, toLetter } from './alphabet'
import { REFLECTORS, ROTORS, type ReflectorName, type RotorName } from './components'

export type Triple<T> = readonly [T, T, T]
export type Positions = Triple<number>

export interface MachineSettings {
  reflector: ReflectorName
  rotors: Triple<RotorName>
  rings: Triple<number>
  plugboard: readonly string[]
}

export interface SignalTrace {
  key: string
  afterPlugboardIn: string
  forward: Triple<string>
  reflected: string
  backward: Triple<string>
  lamp: string
}

export interface KeyPressResult {
  positions: Positions
  trace: SignalTrace
}

export const MAX_PLUGBOARD_PAIRS = 13

const inverseWirings = new Map<string, string>()

function inverseOf(wiring: string): string {
  const cached = inverseWirings.get(wiring)
  if (cached) {
    return cached
  }
  const inverse = Array.from<string>({ length: 26 })
  for (let i = 0; i < 26; i++) {
    inverse[toIndex(wiring[i])] = ALPHABET[i]
  }
  const result = inverse.join('')
  inverseWirings.set(wiring, result)
  return result
}

export function plugboardError(pairs: readonly string[]): string | null {
  if (pairs.length > MAX_PLUGBOARD_PAIRS) {
    return `Le tableau de connexions accepte au plus ${MAX_PLUGBOARD_PAIRS} câbles.`
  }
  const used = new Set<string>()
  for (const pair of pairs) {
    if (!/^[A-Z]{2}$/.test(pair)) {
      return `Paire invalide : « ${pair} ». Une paire est formée de deux lettres.`
    }
    if (pair[0] === pair[1]) {
      return `Paire invalide : « ${pair} ». Une lettre ne peut pas être reliée à elle-même.`
    }
    for (const letter of pair) {
      if (used.has(letter)) {
        return `La lettre ${letter} est utilisée par deux câbles.`
      }
      used.add(letter)
    }
  }
  return null
}

export function parsePlugboard(text: string): string[] {
  return text
    .toUpperCase()
    .split(/[^A-Z]+/)
    .filter((pair) => pair.length > 0)
}

function plugboardMap(pairs: readonly string[]): string {
  const map = ALPHABET.split('')
  for (const pair of pairs) {
    const a = toIndex(pair[0])
    const b = toIndex(pair[1])
    map[a] = pair[1]
    map[b] = pair[0]
  }
  return map.join('')
}

export function validateSettings(settings: MachineSettings): string | null {
  const [left, middle, right] = settings.rotors
  if (left === middle || left === right || middle === right) {
    return 'Chaque rotor ne peut être monté qu’une seule fois.'
  }
  if (settings.rings.some((ring) => !Number.isInteger(ring) || ring < 0 || ring > 25)) {
    return 'Les réglages d’anneau vont de A à Z.'
  }
  return plugboardError(settings.plugboard)
}

export function isAtNotch(rotor: RotorName, position: number): boolean {
  return ROTORS[rotor].notch.includes(toLetter(position))
}

export function stepRotors(rotors: Triple<RotorName>, positions: Positions): Positions {
  const [left, middle, right] = positions
  const middleAtNotch = isAtNotch(rotors[1], middle)
  const rightAtNotch = isAtNotch(rotors[2], right)
  return [
    middleAtNotch ? mod(left + 1, 26) : left,
    middleAtNotch || rightAtNotch ? mod(middle + 1, 26) : middle,
    mod(right + 1, 26),
  ]
}

function throughRotor(wiring: string, letter: string, position: number, ring: number): string {
  const offset = position - ring
  const entry = mod(toIndex(letter) + offset, 26)
  return toLetter(toIndex(wiring[entry]) - offset)
}

export function traceSignal(settings: MachineSettings, positions: Positions, key: string): SignalTrace {
  const plugboard = plugboardMap(settings.plugboard)
  const rotorWirings = settings.rotors.map((name) => ROTORS[name].wiring)
  const reflector = REFLECTORS[settings.reflector].wiring

  const afterPlugboardIn = plugboard[toIndex(key)]
  const right = throughRotor(rotorWirings[2], afterPlugboardIn, positions[2], settings.rings[2])
  const middle = throughRotor(rotorWirings[1], right, positions[1], settings.rings[1])
  const left = throughRotor(rotorWirings[0], middle, positions[0], settings.rings[0])
  const reflected = reflector[toIndex(left)]
  const backLeft = throughRotor(inverseOf(rotorWirings[0]), reflected, positions[0], settings.rings[0])
  const backMiddle = throughRotor(inverseOf(rotorWirings[1]), backLeft, positions[1], settings.rings[1])
  const backRight = throughRotor(inverseOf(rotorWirings[2]), backMiddle, positions[2], settings.rings[2])
  const lamp = plugboard[toIndex(backRight)]

  return {
    key: key.toUpperCase(),
    afterPlugboardIn,
    forward: [right, middle, left],
    reflected,
    backward: [backLeft, backMiddle, backRight],
    lamp,
  }
}

export function pressKey(settings: MachineSettings, positions: Positions, key: string): KeyPressResult {
  const stepped = stepRotors(settings.rotors, positions)
  return { positions: stepped, trace: traceSignal(settings, stepped, key) }
}

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .toUpperCase()
    .replace(/Ł/g, 'L')
    .replace(/ß/g, 'SS')
    .replace(/[^A-Z]/g, '')
}

export function encipherText(
  settings: MachineSettings,
  positions: Positions,
  text: string,
): { output: string; positions: Positions } {
  let current = positions
  let output = ''
  for (const key of normalizeText(text)) {
    const result = pressKey(settings, current, key)
    current = result.positions
    output += result.trace.lamp
  }
  return { output, positions: current }
}

export function groupByFive(text: string): string {
  return text.match(/.{1,5}/g)?.join(' ') ?? ''
}

export function positionsFromLetters(letters: string): Positions {
  const [a, b, c] = normalizeText(letters).split('').map(toIndex)
  return [a, b, c]
}

export function positionsToLetters(positions: Positions): string {
  return positions.map(toLetter).join('')
}
