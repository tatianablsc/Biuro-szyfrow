import { toLetter } from '../enigma/alphabet'

export const KEYBOARD_ROWS = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML']

export const MACHINE_WIDTH = 900

export interface Point {
  x: number
  y: number
}

export function boardLayout(spacing: number, top: number, rowGap: number): Record<string, Point> {
  const points: Record<string, Point> = {}
  KEYBOARD_ROWS.forEach((row, rowIndex) => {
    const start = MACHINE_WIDTH / 2 - ((row.length - 1) * spacing) / 2
    ;[...row].forEach((letter, index) => {
      points[letter] = { x: start + index * spacing, y: top + rowIndex * rowGap }
    })
  })
  return points
}

export type LabelMode = 'letters' | 'numbers'

export function positionLabel(position: number, mode: LabelMode): string {
  return mode === 'letters' ? toLetter(position) : String(((position % 26) + 26) % 26 + 1).padStart(2, '0')
}

export const CABLE_COLORS = ['#e8b04a', '#4fb3d9', '#8bc34a', '#c792ea', '#f78c6c', '#e0e0e0', '#ffcb6b', '#80cbc4', '#f06292', '#aed581', '#90a4ae', '#ba68c8', '#7986cb']
