import { encipherText, positionsFromLetters, positionsToLetters, stepRotors, type MachineSettings, type Positions } from '../enigma/machine'

export const KEY_SHEET_SETTINGS: MachineSettings = {
  reflector: 'B',
  rotors: ['I', 'II', 'III'],
  rings: [0, 0, 0],
  plugboard: [],
}
export const KEY_SHEET_START = 'WAR'
export const KEY_SHEET_PLAINTEXT = 'KEINEBESONDERENEREIGNISSE'
export const KEY_SHEET_CIPHERTEXT = encipherText(KEY_SHEET_SETTINGS, positionsFromLetters(KEY_SHEET_START), KEY_SHEET_PLAINTEXT).output

export const STEPPING_START = 'ADT'
export const STEPPING_PRESSES = 4

export function expectedStepping(): string {
  let positions: Positions = positionsFromLetters(STEPPING_START)
  for (let i = 0; i < STEPPING_PRESSES; i++) {
    positions = stepRotors(['I', 'II', 'III'], positions)
  }
  return positionsToLetters(positions)
}

export const CRIB = 'WETTERVORHERSAGE'
export const CRIB_PLAINTEXT = 'ANXWETTERVORHERSAGEXFUERXMORGENXREGENXUNDXWIND'
export const CRIB_MAX_OFFSET = 7
const CRIB_SETTINGS: MachineSettings = {
  reflector: 'B',
  rotors: ['I', 'III', 'IV'],
  rings: [0, 0, 0],
  plugboard: ['AQ', 'EZ', 'RT', 'LO'],
}
export const CRIB_CIPHERTEXT = encipherText(CRIB_SETTINGS, positionsFromLetters('FVE'), CRIB_PLAINTEXT).output

export function conflictsAt(offset: number): number[] {
  const conflicts: number[] = []
  for (let i = 0; i < CRIB.length; i++) {
    if (CRIB_CIPHERTEXT[offset + i] === CRIB[i]) {
      conflicts.push(i)
    }
  }
  return conflicts
}
