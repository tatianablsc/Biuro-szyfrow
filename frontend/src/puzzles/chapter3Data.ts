import { buildCatalogueChunk, CATALOGUE_SIZE, characteristicAt, type Catalogue } from '../enigma/catalogue'
import type { RotorName } from '../enigma/components'
import { cyclesOf, dailyProducts } from '../enigma/cycles'
import { encipherText, positionsFromLetters, positionsToLetters, type MachineSettings, type Positions, type Triple } from '../enigma/machine'

export const CYCLOMETER_ORDER: Triple<RotorName> = ['III', 'I', 'II']
export const CYCLOMETER_TARGET = '8.8.5.5'
export const CYCLOMETER_ANSWER = 'J'

export function cyclometerReading(right: number): string {
  return characteristicAt({ rotors: CYCLOMETER_ORDER, reflector: 'B' }, [0, 0, right]).split(' / ')[0]
}

export const DAY_CABLES = ['AQ', 'EZ', 'RT', 'LO', 'MX', 'BK']
export const DAY3_SETTINGS: MachineSettings = { reflector: 'B', rotors: ['III', 'I', 'II'], rings: [0, 0, 0], plugboard: DAY_CABLES }
export const DAY3_GROUND: Positions = positionsFromLetters('DEZ')
export const DAY3_CHARACTERISTIC = characteristicAt({ rotors: DAY3_SETTINGS.rotors, reflector: 'B' }, DAY3_GROUND)
export const DAY3_CYCLES = dailyProducts(DAY3_SETTINGS, DAY3_GROUND).map(cyclesOf)

export const ORDERS: Triple<RotorName>[] = [
  ['I', 'II', 'III'],
  ['I', 'III', 'II'],
  ['II', 'I', 'III'],
  ['II', 'III', 'I'],
  ['III', 'I', 'II'],
  ['III', 'II', 'I'],
]

export interface Candidate {
  order: Triple<RotorName>
  ground: string
}

export const DAY3_CANDIDATES: Candidate[] = [
  { order: ['I', 'II', 'III'], ground: 'ABH' },
  { order: ['I', 'II', 'III'], ground: 'DLD' },
  { order: ['II', 'III', 'I'], ground: 'TGG' },
  { order: ['III', 'I', 'II'], ground: 'DEZ' },
]

export const DAY3_KEY = 'HGW'
export const DAY3_INDICATOR = encipherText(DAY3_SETTINGS, DAY3_GROUND, DAY3_KEY + DAY3_KEY).output

export function tryCandidate(candidate: Candidate): string {
  const settings: MachineSettings = { ...DAY3_SETTINGS, rotors: candidate.order }
  return encipherText(settings, positionsFromLetters(candidate.ground), DAY3_INDICATOR).output
}

export function parseStructure(text: string): string {
  return text
    .split(/[^0-9]+/)
    .filter((part) => part.length > 0)
    .map(Number)
    .sort((a, b) => b - a)
    .join('.')
}

export interface CatalogueEntry {
  order: Triple<RotorName>
  ground: string
}

let catalogues: Catalogue[] | null = null

export function cachedCatalogues(): Catalogue[] | null {
  return catalogues
}

export function buildCatalogues(onProgress: (done: number) => void, chunk = 1500): Promise<Catalogue[]> {
  const result: Catalogue[] = ORDERS.map(() => new Map())
  const total = ORDERS.length * CATALOGUE_SIZE
  let done = 0
  return new Promise((resolve) => {
    const step = () => {
      const order = Math.floor(done / CATALOGUE_SIZE)
      const from = done % CATALOGUE_SIZE
      const to = Math.min(CATALOGUE_SIZE, from + chunk)
      buildCatalogueChunk({ rotors: ORDERS[order], reflector: 'B' }, result[order], from, to)
      done += to - from
      onProgress(done / total)
      if (done < total) {
        window.setTimeout(step, 0)
      } else {
        catalogues = result
        resolve(result)
      }
    }
    step()
  })
}

export function lookUp(built: Catalogue[], characteristic: string): CatalogueEntry[] {
  return built.flatMap((catalogue, index) =>
    (catalogue.get(characteristic) ?? []).map((position) => ({
      order: ORDERS[index],
      ground: positionsToLetters([Math.floor(position / 676) % 26, Math.floor(position / 26) % 26, position % 26]),
    })),
  )
}

export function cyclometerCycles(right: number): string[] {
  const settings: MachineSettings = { reflector: 'B', rotors: CYCLOMETER_ORDER, rings: [0, 0, 0], plugboard: [] }
  return cyclesOf(dailyProducts(settings, [0, 0, right])[0])
}
