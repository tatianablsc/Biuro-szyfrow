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

  it('le double pas mène de ADT à BFX en quatre frappes', () => {
    expect(expectedStepping()).toBe('BFX')
  })

  it('valide la bonne position des rotors', () => {
    const onSolved = vi.fn()
    render(<SteppingPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Rotor gauche vers le haut' }))
    fireEvent.click(screen.getByRole('button', { name: 'Rotor milieu vers le haut' }))
    fireEvent.click(screen.getByRole('button', { name: 'Rotor milieu vers le haut' }))
    for (let i = 0; i < 4; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Rotor droite vers le haut' }))
    }
    fireEvent.click(screen.getByRole('button', { name: 'Valider la position' }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('le mot probable n’a qu’une seule place possible, la vraie', () => {
    const possible = Array.from({ length: CRIB_MAX_OFFSET + 1 }, (_, offset) => offset).filter((offset) => conflictsAt(offset).length === 0)
    expect(possible).toEqual([CRIB_PLAINTEXT.indexOf(CRIB)])
  })

  it('refuse une place où une lettre tomberait sur elle-même', () => {
    const onSolved = vi.fn()
    render(<CribPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Le mot est ici' }))
    expect(onSolved).not.toHaveBeenCalled()
    for (let i = 0; i < 3; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Décaler à droite' }))
    }
    fireEvent.click(screen.getByRole('button', { name: 'Le mot est ici' }))
    expect(onSolved).toHaveBeenCalled()
  })
})
