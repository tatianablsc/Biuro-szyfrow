import { act, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('ouvre sur le menu principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Biuro Szyfrów' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Menu principal' })).toBeInTheDocument()
  })

  it('présente les trois mathématiciens polonais', () => {
    render(<App />)
    const list = screen.getByRole('list', { name: 'Mathématiciens du Biuro Szyfrów' })
    expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Marian Rejewski',
      'Jerzy Różycki',
      'Henryk Zygalski',
    ])
  })

  it('ouvre le bac à sable depuis le menu', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Bac à sable' }))
    expect(screen.getByRole('application', { name: 'Machine Enigma' })).toBeInTheDocument()
  })

  it('se pilote au clavier', () => {
    render(<App />)
    fireEvent.keyDown(window, { key: 'ArrowDown' })
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(screen.getByRole('application', { name: 'Machine Enigma' })).toBeInTheDocument()
  })

  it('affiche les cinq chapitres, dont le dernier bientôt', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Mode histoire' }))
    expect(screen.getByRole('button', { name: 'Chapitre 1 : La machine' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Chapitre 4 : Les nouvelles méthodes' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Chapitre 5 : La transmission (bientôt)' })).toBeDisabled()
  })

  it('affiche l’écran noir du chapitre puis le chapitre', () => {
    vi.useFakeTimers()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Mode histoire' }))
    fireEvent.click(screen.getByRole('button', { name: 'Chapitre 1 : La machine' }))
    expect(screen.getByRole('dialog', { name: 'Chapitre 1' })).toHaveTextContent('La machine')
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    fireEvent.keyDown(window, { key: 'a' })
    expect(screen.getByRole('article', { name: "Document d'archive" })).toBeInTheDocument()
    expect(screen.getByRole('dialog', { name: 'Dialogue' })).toHaveTextContent('Gwido Langer')
    vi.useRealTimers()
  })
})
