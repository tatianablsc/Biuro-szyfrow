import { ALPHABET, toIndex } from './alphabet'
import { encipherText, type MachineSettings, type Positions } from './machine'

export type Permutation = string

export function permutationAt(settings: MachineSettings, ground: Positions, offset: number): Permutation {
  const filler = 'A'.repeat(offset)
  return ALPHABET.split('')
    .map((letter) => encipherText(settings, ground, filler + letter).output[offset])
    .join('')
}

export function compose(first: Permutation, second: Permutation): Permutation {
  return ALPHABET.split('')
    .map((letter) => second[toIndex(first[toIndex(letter)])])
    .join('')
}

export function dailyProducts(settings: MachineSettings, ground: Positions): [Permutation, Permutation, Permutation] {
  const single = [0, 1, 2, 3, 4, 5].map((offset) => permutationAt(settings, ground, offset))
  return [compose(single[0], single[3]), compose(single[1], single[4]), compose(single[2], single[5])]
}

export function cyclesOf(permutation: Permutation): string[] {
  const seen = new Set<string>()
  const cycles: string[] = []
  for (const start of ALPHABET) {
    if (seen.has(start)) {
      continue
    }
    let cycle = ''
    let current = start
    while (!seen.has(current)) {
      seen.add(current)
      cycle += current
      current = permutation[toIndex(current)]
    }
    cycles.push(cycle)
  }
  return cycles
}

export function cycleStructure(permutation: Permutation): number[] {
  return cyclesOf(permutation)
    .map((cycle) => cycle.length)
    .sort((a, b) => b - a)
}

export function formatStructure(structure: number[]): string {
  return structure.join(' · ')
}
