import { ALPHABET } from '../enigma/alphabet'
import { cycleStructure, cyclesOf, dailyProducts } from '../enigma/cycles'
import { encipherText, type MachineSettings, type Positions } from '../enigma/machine'

export const DAY_SETTINGS: MachineSettings = {
  reflector: 'B',
  rotors: ['II', 'I', 'III'],
  rings: [0, 0, 0],
  plugboard: ['AQ', 'EZ', 'RT', 'LO', 'MX', 'BK'],
}
export const DAY_GROUND: Positions = [1, 18, 3]

function shuffled(seed: number): string[] {
  const letters = ALPHABET.split('')
  let state = seed
  for (let i = letters.length - 1; i > 0; i--) {
    state = (state * 1103515245 + 12345) % 2147483648
    const j = state % (i + 1)
    ;[letters[i], letters[j]] = [letters[j], letters[i]]
  }
  return letters
}

function buildIndicators(): string[] {
  const first = shuffled(7)
  const second = shuffled(19)
  const third = shuffled(31)
  const order = shuffled(43)
  const indicators = first.map((letter, i) => {
    const key = letter + second[i] + third[i]
    return encipherText(DAY_SETTINGS, DAY_GROUND, key + key).output
  })
  return order.map((letter) => indicators[letter.charCodeAt(0) - 65])
}

export const INDICATORS = buildIndicators()

export const [AD, BE, CF] = dailyProducts(DAY_SETTINGS, DAY_GROUND)
export const AD_CYCLES = cyclesOf(AD)
export const AD_STRUCTURE = cycleStructure(AD)
export const A_CYCLE = AD_CYCLES.find((cycle) => cycle.includes('A')) ?? ''

export const NO_CABLE_SETTINGS: MachineSettings = { ...DAY_SETTINGS, plugboard: [] }
export const [AD_WITHOUT_CABLES] = dailyProducts(NO_CABLE_SETTINGS, DAY_GROUND)

export const OTHER_DAY_SETTINGS: MachineSettings = { ...DAY_SETTINGS, plugboard: ['CS', 'DU', 'FW', 'GN', 'HY', 'IP'] }

export interface OtherDay {
  label: string
  cycles: string[]
  sameRotors: boolean
}

function otherDay(label: string, ground: Positions, sameRotors: boolean): OtherDay {
  const cycles = cyclesOf(dailyProducts(OTHER_DAY_SETTINGS, ground)[0])
  return { label, cycles: [...cycles.slice(1), cycles[0]], sameRotors }
}

export const OTHER_DAYS: OtherDay[] = [
  otherDay('Relevé 1', [0, 3, 19], false),
  otherDay('Relevé 2', [1, 11, 8], false),
  otherDay('Relevé 3', DAY_GROUND, true),
  otherDay('Relevé 4', [0, 7, 12], false),
]
