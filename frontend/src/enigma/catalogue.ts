import { mod } from './alphabet'
import { REFLECTORS, ROTORS, type ReflectorName, type RotorName } from './components'
import { stepRotors, type Positions, type Triple } from './machine'

const SIZE = 26

function toNumbers(wiring: string): number[] {
  return wiring.split('').map((letter) => letter.charCodeAt(0) - 65)
}

function inverse(wiring: number[]): number[] {
  const result = new Array<number>(SIZE)
  wiring.forEach((target, index) => {
    result[target] = index
  })
  return result
}

export interface CatalogueMachine {
  rotors: Triple<RotorName>
  reflector: ReflectorName
}

export function singlesAt(machine: CatalogueMachine, ground: Positions): number[][] {
  const forward = machine.rotors.map((name) => toNumbers(ROTORS[name].wiring))
  const backward = forward.map(inverse)
  const reflector = toNumbers(REFLECTORS[machine.reflector].wiring)
  const singles: number[][] = []
  let positions = ground
  for (let offset = 0; offset < 6; offset++) {
    positions = stepRotors(machine.rotors, positions)
    const permutation = new Array<number>(SIZE)
    for (let letter = 0; letter < SIZE; letter++) {
      let signal = letter
      for (let slot = 2; slot >= 0; slot--) {
        signal = mod(forward[slot][mod(signal + positions[slot], SIZE)] - positions[slot], SIZE)
      }
      signal = reflector[signal]
      for (let slot = 0; slot <= 2; slot++) {
        signal = mod(backward[slot][mod(signal + positions[slot], SIZE)] - positions[slot], SIZE)
      }
      permutation[letter] = signal
    }
    singles.push(permutation)
  }
  return singles
}

export function characteristicAt(machine: CatalogueMachine, ground: Positions): string {
  const singles = singlesAt(machine, ground)
  return [0, 1, 2]
    .map((pair) => structureOf(singles[pair].map((value) => singles[pair + 3][value])))
    .join(' / ')
}

function structureOf(permutation: number[]): string {
  const seen = new Array<boolean>(SIZE).fill(false)
  const lengths: number[] = []
  for (let start = 0; start < SIZE; start++) {
    if (seen[start]) {
      continue
    }
    let length = 0
    let current = start
    while (!seen[current]) {
      seen[current] = true
      current = permutation[current]
      length++
    }
    lengths.push(length)
  }
  return lengths.sort((a, b) => b - a).join('.')
}

export function positionFromIndex(index: number): Positions {
  return [Math.floor(index / 676) % SIZE, Math.floor(index / SIZE) % SIZE, index % SIZE]
}

export type Catalogue = Map<string, number[]>

export function buildCatalogueChunk(machine: CatalogueMachine, catalogue: Catalogue, from: number, to: number): void {
  for (let index = from; index < to; index++) {
    const key = characteristicAt(machine, positionFromIndex(index))
    const entry = catalogue.get(key)
    if (entry) {
      entry.push(index)
    } else {
      catalogue.set(key, [index])
    }
  }
}

export const CATALOGUE_SIZE = SIZE * SIZE * SIZE
