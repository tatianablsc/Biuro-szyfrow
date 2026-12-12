import { mod, toLetter } from '../enigma/alphabet'
import { singlesAt, type CatalogueMachine } from '../enigma/catalogue'
import type { Positions } from '../enigma/machine'

export const MACHINE4: CatalogueMachine = { rotors: ['II', 'III', 'I'], reflector: 'B' }

export interface Intercept {
  ground: string
  indicator: string
}

export const INTERCEPTS: Intercept[] = [
  { ground: 'SCP', indicator: 'YHBDJE' },
  { ground: 'OHP', indicator: 'GSUYAK' },
  { ground: 'RDZ', indicator: 'WAGNMG' },
  { ground: 'WGC', indicator: 'JGRNLI' },
  { ground: 'IXR', indicator: 'TOKMJI' },
  { ground: 'OAT', indicator: 'WORGWR' },
  { ground: 'XIV', indicator: 'PKGDOX' },
  { ground: 'ZVA', indicator: 'HMHYGB' },
  { ground: 'NKA', indicator: 'UIPUID' },
  { ground: 'MOL', indicator: 'DHSXAZ' },
  { ground: 'JXI', indicator: 'LFAZWA' },
  { ground: 'LKL', indicator: 'PKIUBX' },
]

export function isFemale(indicator: string): boolean {
  return indicator[0] === indicator[3] || indicator[1] === indicator[4] || indicator[2] === indicator[5]
}

export function femalePairs(indicator: string): number[] {
  return [0, 1, 2].filter((index) => indicator[index] === indicator[index + 3])
}

export function encryptIndicator(ground: Positions, key: Positions): string {
  const singles = singlesAt(MACHINE4, ground)
  return [0, 1, 2, 3, 4, 5].map((offset) => toLetter(singles[offset][key[offset % 3]])).join('')
}

export function hasFixedPoint(position: Positions, letter?: number): boolean {
  const singles = singlesAt(MACHINE4, position)
  for (let value = 0; value < 26; value++) {
    if ((letter === undefined || letter === value) && singles[3][singles[0][value]] === value) {
      return true
    }
  }
  return false
}

export const SHEET_LEFT = 7

let holeTable: boolean[] | null = null

export function sheetHoles(): boolean[] {
  if (!holeTable) {
    holeTable = []
    for (let middle = 0; middle < 26; middle++) {
      for (let right = 0; right < 26; right++) {
        holeTable.push(hasFixedPoint([SHEET_LEFT, middle, right]))
      }
    }
  }
  return holeTable
}

export interface DeckMessage {
  ground: string
  indicator: string
  sheet: boolean
}

export interface SheetMessage {
  ground: string
  indicator: string
}

export const SHEET_MESSAGES: SheetMessage[] = [
  { ground: 'HSC', indicator: 'FIJFBL' },
  { ground: 'HOJ', indicator: 'KZGKED' },
  { ground: 'HRT', indicator: 'BFCBSH' },
  { ground: 'HZZ', indicator: 'MBTMSL' },
  { ground: 'HCB', indicator: 'HHGHWC' },
  { ground: 'HTV', indicator: 'KDQKRA' },
  { ground: 'HLM', indicator: 'CXRCNI' },
]

export const SHEET_ANSWER = 'LE'

export function sheetLit(message: SheetMessage, column: number, row: number): boolean {
  const middle = mod(message.ground.charCodeAt(1) - 65 - column, 26)
  const right = mod(message.ground.charCodeAt(2) - 65 - row, 26)
  return sheetHoles()[middle * 26 + right]
}

export function litCells(messages: SheetMessage[]): number[] {
  const cells: number[] = []
  for (let column = 0; column < 26; column++) {
    for (let row = 0; row < 26; row++) {
      if (messages.every((message) => sheetLit(message, column, row))) {
        cells.push(column * 26 + row)
      }
    }
  }
  return cells
}

export interface BombaMessage {
  ground: string
  indicator: string
}

export const BOMBA_MESSAGES: BombaMessage[] = [
  { ground: 'ODS', indicator: 'KDVKIE' },
  { ground: 'UGM', indicator: 'KNQKEK' },
  { ground: 'LEM', indicator: 'KMZKNT' },
]

export const BOMBA_LETTER = 'K'
export const BOMBA_STOP = 'LUE'
export const BOMBA_SIZE = 17576

export function offsets(): Positions[] {
  const first = BOMBA_MESSAGES[0].ground
  return BOMBA_MESSAGES.map(({ ground }) => {
    const shift = (slot: number) => mod(ground.charCodeAt(slot) - first.charCodeAt(slot), 26)
    return [shift(0), shift(1), shift(2)]
  })
}

export function positionAt(index: number): Positions {
  return [Math.floor(index / 676) % 26, Math.floor(index / 26) % 26, index % 26]
}

export function positionText(index: number): string {
  return positionAt(index).map(toLetter).join('')
}

export function offsetText(shift: Positions): string {
  return shift.map(toLetter).join('')
}

export function parseOffset(text: string): Positions | null {
  const clean = text.toUpperCase()
  if (!/^[A-Z]{3}$/.test(clean)) {
    return null
  }
  return [clean.charCodeAt(0) - 65, clean.charCodeAt(1) - 65, clean.charCodeAt(2) - 65]
}

export function machineText(index: number, shift: Positions): string {
  return positionAt(index).map((value, slot) => toLetter(mod(value + shift[slot], 26))).join('')
}

export function createBomba(letter: string, shifts: Positions[] = offsets()) {
  const target = letter.toUpperCase().charCodeAt(0) - 65
  const memo = new Int8Array(BOMBA_SIZE).fill(-1)
  const fixes = (index: number) => {
    if (memo[index] === -1) {
      memo[index] = hasFixedPoint(positionAt(index), target) ? 1 : 0
    }
    return memo[index] === 1
  }
  return (from: number, to: number): number[] => {
    const stops: number[] = []
    for (let index = from; index < to; index++) {
      const start = positionAt(index)
      const ok = shifts.every((shift) => {
        const position = [0, 1, 2].map((slot) => mod(start[slot] + shift[slot], 26))
        return fixes(position[0] * 676 + position[1] * 26 + position[2])
      })
      if (ok) {
        stops.push(index)
      }
    }
    return stops
  }
}

const NO_SHEET: DeckMessage[] = [
  { ground: 'HAK', indicator: 'EWQVPH', sheet: false },
  { ground: 'HQB', indicator: 'FZYMED', sheet: false },
  { ground: 'HWN', indicator: 'ERQBXJ', sheet: false },
]

export const SHEET_DECK: DeckMessage[] = [
  ...SHEET_MESSAGES.slice(0, 2).map((message) => ({ ...message, sheet: true })),
  NO_SHEET[0],
  ...SHEET_MESSAGES.slice(2, 4).map((message) => ({ ...message, sheet: true })),
  NO_SHEET[1],
  ...SHEET_MESSAGES.slice(4, 6).map((message) => ({ ...message, sheet: true })),
  NO_SHEET[2],
  ...SHEET_MESSAGES.slice(6).map((message) => ({ ...message, sheet: true })),
]
