import { fireEvent, render, screen } from '@testing-library/react'
import { CablesPuzzle } from './CablesPuzzle'
import { A_CYCLE, AD, AD_CYCLES, INDICATORS } from './chapter2Data'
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
    fireEvent.click(screen.getByRole('button', { name: '8 · 8 · 5 · 5' }))
    expect(onSolved).toHaveBeenCalled()
  })

  it('les câbles ne changent pas la longueur des cycles', () => {
    const onSolved = vi.fn()
    render(<CablesPuzzle onSolved={onSolved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Le nombre et la longueur des cycles' }))
    expect(onSolved).toHaveBeenCalled()
  })
})
