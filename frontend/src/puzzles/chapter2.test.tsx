import { fireEvent, render, screen } from '@testing-library/react'
import { CablesPuzzle } from './CablesPuzzle'
import { cycleStructure, cyclesOf } from '../enigma/cycles'
import { A_CYCLE, AD, AD_CYCLES, AD_STRUCTURE, INDICATORS, OTHER_DAYS } from './chapter2Data'
import { ChainPuzzle } from './ChainPuzzle'
import { StructurePuzzle } from './StructurePuzzle'

describe('Énigmes du chapitre 2', () => {
  it('26 indicatifs couvrent toutes les premières lettres', () => {
    expect(new Set(INDICATORS.map((indicator) => indicator[0])).size).toBe(26)
  })

  it('les indicatifs relient la 1re et la 4e lettre selon AD', () => {
    for (const indicator of INDICATORS) {
      expect(AD[indicator.charCodeAt(0) - 65]).toBe(indicator[3])
    }
  })

  it('la chaîne partant de A se referme et résout l’énigme', () => {
    const onSolved = vi.fn()
    render(<ChainPuzzle onSolved={onSolved} />)
    for (const letter of A_CYCLE) {
      const indicator = INDICATORS.find((candidate) => candidate[0] === letter)!
      fireEvent.click(screen.getByText((_, element) => element?.tagName === 'BUTTON' && element.textContent === indicator))
    }
    expect(onSolved).toHaveBeenCalledOnce()
  })

  it('retrouve la structure des cycles une fois tous tracés', () => {
    const onSolved = vi.fn()
    render(<StructurePuzzle onSolved={onSolved} />)
    for (const cycle of AD_CYCLES) {
      fireEvent.click(screen.getByRole('button', { name: `${cycle[0]} donne ${AD[cycle.charCodeAt(0) - 65]}` }))
    }
    expect(screen.queryByText(/lettres/)).not.toBeInTheDocument()
    const field = screen.getByLabelText(/Longueur de chaque cycle/)
    fireEvent.change(field, { target: { value: '8 8 5 4 1' } })
    fireEvent.submit(field)
    expect(onSolved).not.toHaveBeenCalled()
    fireEvent.change(field, { target: { value: '5 8 5 8' } })
    fireEvent.submit(field)
    expect(onSolved).toHaveBeenCalled()
  })

  it('un seul relevé a la même structure que le jour étudié', () => {
    const structure = (cycles: string[]) => cycles.map((cycle) => cycle.length).sort((a, b) => b - a).join('.')
    const matching = OTHER_DAYS.filter((day) => structure(day.cycles) === [...AD_STRUCTURE].sort((a, b) => b - a).join('.'))
    expect(matching).toHaveLength(1)
    expect(matching[0].sameRotors).toBe(true)
    expect(cycleStructure(AD)).toEqual(AD_STRUCTURE)
    expect(cyclesOf(AD)).not.toEqual(matching[0].cycles)
  })

  it('choisir le relevé de la même position résout l’énigme', () => {
    const onSolved = vi.fn()
    render(<CablesPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Relevé 1' }))
    expect(onSolved).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Relevé 3' }))
    expect(onSolved).toHaveBeenCalled()
  })
})
