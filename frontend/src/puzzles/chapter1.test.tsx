import { fireEvent, render, screen } from '@testing-library/react'
import { conflictsAt, CRIB, CRIB_MAX_OFFSET, CRIB_PLAINTEXT, expectedStepping, KEY_SHEET_CIPHERTEXT, KEY_SHEET_PLAINTEXT } from './chapter1Data'
import { CribPuzzle } from './CribPuzzle'
import { KeySheetPuzzle } from './KeySheetPuzzle'
import { SteppingPuzzle } from './SteppingPuzzle'

describe('Énigmes du chapitre 1', () => {
  it('la feuille de clés donne un message chiffré différent du clair', () => {
    expect(KEY_SHEET_CIPHERTEXT).toHaveLength(KEY_SHEET_PLAINTEXT.length)
    expect(KEY_SHEET_CIPHERTEXT).not.toEqual(KEY_SHEET_PLAINTEXT)
  })

  it('accepte le message en clair, avec espaces et minuscules', () => {
    const onSolved = vi.fn()
    render(<KeySheetPuzzle onSolved={onSolved} />)
    fireEvent.change(screen.getByLabelText('Message en clair'), { target: { value: 'keine besonderen ereignisse' } })
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('refuse une mauvaise réponse', () => {
    const onSolved = vi.fn()
    render(<KeySheetPuzzle onSolved={onSolved} />)
    fireEvent.change(screen.getByLabelText('Message en clair'), { target: { value: 'AAAA' } })
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    expect(onSolved).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('le double pas mène de ADR à BFY en sept frappes', () => {
    expect(expectedStepping()).toBe('BFY')
  })

  it('valide la bonne position des rotors', () => {
    const onSolved = vi.fn()
    render(<SteppingPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Rotor gauche vers le haut' }))
    fireEvent.click(screen.getByRole('button', { name: 'Rotor milieu vers le haut' }))
    fireEvent.click(screen.getByRole('button', { name: 'Rotor milieu vers le haut' }))
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Rotor droite vers le haut' }))
    }
    fireEvent.click(screen.getByRole('button', { name: 'Valider la position' }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('le mot probable garde quatre places possibles, dont la vraie', () => {
    const possible = Array.from({ length: CRIB_MAX_OFFSET + 1 }, (_, offset) => offset).filter((offset) => conflictsAt(offset).length === 0)
    expect(possible).toEqual([3, 8, 12, 14])
    expect(possible).toContain(CRIB_PLAINTEXT.indexOf(CRIB))
  })

  it('demande de marquer toutes les places possibles, et seulement elles', () => {
    const onSolved = vi.fn()
    render(<CribPuzzle onSolved={onSolved} />)
    const goTo = (target: number) => {
      for (let i = 0; i < CRIB_MAX_OFFSET; i++) {
        fireEvent.click(screen.getByRole('button', { name: 'Décaler à gauche' }))
      }
      for (let i = 0; i < target; i++) {
        fireEvent.click(screen.getByRole('button', { name: 'Décaler à droite' }))
      }
    }
    const mark = () => fireEvent.click(screen.getByRole('button', { name: /^(Marquer cette place|Place marquée)/ }))
    goTo(0)
    mark()
    fireEvent.click(screen.getByRole('button', { name: 'Valider les places' }))
    expect(screen.getByRole('alert')).toHaveTextContent('impossible')
    mark()
    goTo(3)
    mark()
    fireEvent.click(screen.getByRole('button', { name: 'Valider les places' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Il manque 3')
    for (const offset of [8, 12, 14]) {
      goTo(offset)
      mark()
    }
    fireEvent.click(screen.getByRole('button', { name: 'Valider les places' }))
    expect(onSolved).toHaveBeenCalled()
  })
})
