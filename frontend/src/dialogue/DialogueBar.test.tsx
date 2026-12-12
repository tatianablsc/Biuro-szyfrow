import { act, fireEvent, render, screen } from '@testing-library/react'
import { DialogueBar, type DialogueLine } from './DialogueBar'

const LINES: DialogueLine[] = [
  { speaker: 'rejewski', text: 'Bonjour.' },
  { speaker: 'rozycki', text: 'Au travail !' },
]

describe('DialogueBar', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('écrit la réplique lettre par lettre', () => {
    render(<DialogueBar lines={LINES} onDone={() => {}} sound={false} speed={10} />)
    expect(screen.getByRole('dialog', { name: 'Dialogue' })).toHaveTextContent('Marian Rejewski')
    for (let i = 0; i < 3; i++) {
      act(() => {
        vi.advanceTimersByTime(10)
      })
    }
    expect(screen.getByText('Bon')).toBeInTheDocument()
  })

  it('termine la réplique puis passe à la suivante avec Espace', () => {
    render(<DialogueBar lines={LINES} onDone={() => {}} sound={false} speed={10} />)
    fireEvent.keyDown(window, { key: ' ' })
    expect(screen.getByText('Bonjour.')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: ' ' })
    expect(screen.getByRole('dialog', { name: 'Dialogue' })).toHaveTextContent('Jerzy Różycki')
  })

  it('prévient quand le dialogue est fini', () => {
    const onDone = vi.fn()
    render(<DialogueBar lines={LINES} onDone={onDone} sound={false} speed={10} />)
    for (let i = 0; i < 4; i++) {
      fireEvent.keyDown(window, { key: 'Enter' })
    }
    expect(onDone).toHaveBeenCalledOnce()
  })
})
