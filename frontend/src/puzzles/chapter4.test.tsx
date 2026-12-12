import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { positionsFromLetters } from '../enigma/machine'
import { BombaPuzzle } from './BombaPuzzle'
import {
  BOMBA_LETTER,
  BOMBA_MESSAGES,
  BOMBA_SIZE,
  BOMBA_STOP,
  createBomba,
  encryptIndicator,
  INTERCEPTS,
  isFemale,
  litCells,
  positionText,
  SHEET_ANSWER,
  SHEET_LEFT,
  SHEET_DECK,
  SHEET_MESSAGES,
  offsets,
  offsetText,
} from './chapter4Data'
import { FemalesPuzzle } from './FemalesPuzzle'
import { ZygalskiPuzzle } from './ZygalskiPuzzle'

describe('Énigmes du chapitre 4', () => {
  it('contient quatre femelles parmi les douze indicatifs', () => {
    expect(INTERCEPTS.filter((item) => isFemale(item.indicator))).toHaveLength(4)
  })

  it('valide la sélection des femelles', () => {
    const onSolved = vi.fn()
    render(<FemalesPuzzle onSolved={onSolved} />)
    for (const item of INTERCEPTS.filter((entry) => isFemale(entry.indicator))) {
      fireEvent.click(screen.getByRole('button', { name: `Indicatif ${item.indicator}` }))
    }
    fireEvent.click(screen.getByRole('button', { name: /Valider la sélection/ }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('refuse un indicatif sans femelle', () => {
    const onSolved = vi.fn()
    render(<FemalesPuzzle onSolved={onSolved} />)
    const wrong = INTERCEPTS.find((item) => !isFemale(item.indicator))!
    fireEvent.click(screen.getByRole('button', { name: `Indicatif ${wrong.indicator}` }))
    fireEvent.click(screen.getByRole('button', { name: /Valider la sélection/ }))
    expect(onSolved).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('chaque feuille vient d’un vrai message avec une femelle', () => {
    for (const message of SHEET_MESSAGES) {
      expect(message.ground[0]).toBe(String.fromCharCode(65 + SHEET_LEFT))
      expect(message.indicator[0]).toBe(message.indicator[3])
    }
  })

  it('toutes les feuilles ne laissent passer la lumière que par un trou', () => {
    const cells = litCells(SHEET_MESSAGES)
    expect(cells).toHaveLength(1)
    expect(String.fromCharCode(65 + Math.floor(cells[0] / 26), 65 + (cells[0] % 26))).toBe(SHEET_ANSWER)
    expect(litCells(SHEET_MESSAGES.slice(0, -1)).length).toBeGreaterThan(1)
  })

  it('résout les feuilles en cliquant sur le dernier trou', () => {
    const onSolved = vi.fn()
    render(<ZygalskiPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Feuille EWQVPH' }))
    expect(screen.getByRole('alert')).toHaveTextContent('pas de femelle')
    for (const message of SHEET_MESSAGES) {
      fireEvent.click(screen.getByRole('button', { name: `Feuille ${message.indicator}` }))
    }
    fireEvent.click(screen.getByRole('button', { name: `Trou ${SHEET_ANSWER}` }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('les trois messages de la bomba ont une femelle sur la bonne lettre', () => {
    for (const message of BOMBA_MESSAGES) {
      expect(message.indicator[0]).toBe(BOMBA_LETTER)
      expect(message.indicator[3]).toBe(BOMBA_LETTER)
    }
  })

  it('la bomba ne s’arrête qu’une fois avec la bonne lettre', () => {
    const stops = createBomba(BOMBA_LETTER)(0, BOMBA_SIZE)
    expect(stops.map(positionText)).toEqual([BOMBA_STOP])
  })

  it('les écarts de la bomba sont GDU et XBU', () => {
    expect(offsets().map(offsetText)).toEqual(['AAA', 'GDU', 'XBU'])
  })

  it('les messages sans feuille n’ont pas de femelle', () => {
    for (const message of SHEET_DECK.filter((item) => !item.sheet)) {
      expect(isFemale(message.indicator)).toBe(false)
      expect(message.ground[0]).toBe('H')
    }
  })

  it('chiffre un indicatif de façon cohérente', () => {
    const indicator = encryptIndicator(positionsFromLetters('AAA'), positionsFromLetters('ABC'))
    expect(indicator).toHaveLength(6)
  })

  it('résout la bomba avec la bonne lettre', async () => {
    const onSolved = vi.fn()
    render(<BombaPuzzle onSolved={onSolved} />)
    fireEvent.change(screen.getByLabelText('Lettre des femelles'), { target: { value: BOMBA_LETTER } })
    fireEvent.change(screen.getByLabelText('Écart de la machine 2'), { target: { value: 'GDU' } })
    fireEvent.change(screen.getByLabelText('Écart de la machine 3'), { target: { value: 'XBU' } })
    fireEvent.click(screen.getByRole('button', { name: 'Lancer la bomba' }))
    await waitFor(() => expect(onSolved).toHaveBeenCalled(), { timeout: 30000 })
  }, 40000)
})
