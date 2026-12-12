import { fireEvent, render, screen } from '@testing-library/react'
import { buildCatalogueChunk, CATALOGUE_SIZE, characteristicAt, type Catalogue } from '../enigma/catalogue'
import { positionsFromLetters } from '../enigma/machine'
import { CandidatesPuzzle } from './CandidatesPuzzle'
import { CYCLOMETER_ANSWER, CYCLOMETER_TARGET, cyclometerReading, DAY3_CANDIDATES, DAY3_CHARACTERISTIC, DAY3_KEY, lookUp, ORDERS, parseStructure, tryCandidate } from './chapter3Data'
import { CyclometerPuzzle } from './CyclometerPuzzle'

describe('Énigmes du chapitre 3', () => {
  it('une seule position du rotor de droite donne la structure cherchée', () => {
    const matches = Array.from({ length: 26 }, (_, right) => right).filter((right) => cyclometerReading(right) === CYCLOMETER_TARGET)
    expect(matches.map((right) => String.fromCharCode(65 + right))).toEqual([CYCLOMETER_ANSWER])
  })

  it('valide le cyclomètre sur la bonne position', () => {
    const onSolved = vi.fn()
    render(<CyclometerPuzzle onSolved={onSolved} />)
    for (let i = 0; i < 9; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Tourner le rotor de droite vers le haut' }))
    }
    fireEvent.click(screen.getByRole('button', { name: 'C’est cette position'.replace('’', "'") }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('lit une structure tapée librement', () => {
    expect(parseStructure('5 8, 8 5')).toBe('8.8.5.5')
  })

  it('tous les candidats ont la caractéristique du jour', () => {
    for (const candidate of DAY3_CANDIDATES) {
      expect(characteristicAt({ rotors: candidate.order, reflector: 'B' }, positionsFromLetters(candidate.ground))).toBe(DAY3_CHARACTERISTIC)
    }
  })

  it('seul le vrai réglage redonne la clé deux fois', () => {
    const doubled = DAY3_CANDIDATES.filter((candidate) => {
      const text = tryCandidate(candidate)
      return text.slice(0, 3) === text.slice(3)
    })
    expect(doubled).toHaveLength(1)
    expect(tryCandidate(doubled[0])).toBe(DAY3_KEY + DAY3_KEY)
  })

  it('choisir le bon candidat résout l’énigme', () => {
    const onSolved = vi.fn()
    render(<CandidatesPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Essayer III-I-II DEZ' }))
    const field = screen.getByLabelText('Clé du message (3 lettres)')
    fireEvent.change(field, { target: { value: DAY3_KEY } })
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('le catalogue complet donne exactement les quatre candidats', () => {
    const catalogues: Catalogue[] = ORDERS.map((order) => {
      const catalogue: Catalogue = new Map()
      buildCatalogueChunk({ rotors: order, reflector: 'B' }, catalogue, 0, CATALOGUE_SIZE)
      return catalogue
    })
    expect(lookUp(catalogues, DAY3_CHARACTERISTIC)).toEqual(DAY3_CANDIDATES)
  }, 60000)
})
