import { fireEvent, render, screen } from '@testing-library/react'
import { CHAPTER_PUZZLES } from '../story/chapterPuzzles'
import { PuzzleView } from './PuzzleView'

describe('Indices', () => {
  it('chaque énigme propose trois indices', () => {
    for (const puzzles of Object.values(CHAPTER_PUZZLES)) {
      for (const puzzle of puzzles) {
        expect(puzzle.hints).toHaveLength(3)
      }
    }
  })

  it('un indice est dit par un cryptologue et noté dans le carnet', () => {
    const puzzle = CHAPTER_PUZZLES[1][0]
    const onHint = vi.fn()
    render(<PuzzleView puzzle={puzzle} number={1} solved={false} hasNext onSolved={() => {}} onNext={() => {}} onBack={() => {}} onHint={onHint} />)
    fireEvent.click(screen.getByRole('button', { name: 'Demander un indice (0/3)' }))
    expect(onHint).toHaveBeenCalledWith(puzzle.hints[0])
    expect(screen.getByRole('region', { name: "Carnet d'indices" })).toHaveTextContent(puzzle.hints[0].text)
    expect(screen.getByRole('button', { name: 'Demander un indice (1/3)' })).toBeInTheDocument()
  })
})
