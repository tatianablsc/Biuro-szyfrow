import { render, screen, within } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('affiche le titre du jeu', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Biuro Szyfrów' })).toBeInTheDocument()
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

  it('affiche la machine Enigma', () => {
    render(<App />)
    expect(screen.getByRole('application', { name: 'Machine Enigma' })).toBeInTheDocument()
  })
})
