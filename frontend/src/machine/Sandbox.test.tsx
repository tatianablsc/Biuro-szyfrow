import { fireEvent, render, screen } from '@testing-library/react'
import { Sandbox } from './Sandbox'

function pressOnScreen(letter: string) {
  const key = screen.getByRole('button', { name: `Touche ${letter}` })
  fireEvent.pointerDown(key)
  fireEvent.pointerUp(key)
}

describe('Sandbox', () => {
  it('chiffre les lettres cliquées sur le clavier de la machine', () => {
    render(<Sandbox />)
    for (const letter of 'AAAAA') {
      pressOnScreen(letter)
    }
    expect(screen.getByTestId('tape-output')).toHaveTextContent('BDZGO')
  })

  it('allume la lampe tant que la touche du clavier physique est enfoncée', () => {
    render(<Sandbox />)
    fireEvent.keyDown(window, { key: 'a' })
    expect(screen.getByLabelText('Lampe B')).toHaveAttribute('data-lit', 'true')
    fireEvent.keyUp(window, { key: 'a' })
    expect(screen.getByLabelText('Lampe B')).toHaveAttribute('data-lit', 'false')
  })

  it('câble le tableau en cliquant sur deux prises', () => {
    render(<Sandbox />)
    fireEvent.click(screen.getByRole('button', { name: 'Prise A' }))
    fireEvent.click(screen.getByRole('button', { name: 'Prise B' }))
    expect(screen.getByRole('button', { name: 'Prise A, câblée' })).toBeInTheDocument()
    expect(screen.getByLabelText('Paires du tableau de connexions')).toHaveValue('AB')
  })

  it('fait tourner un rotor avec ses flèches', () => {
    render(<Sandbox />)
    fireEvent.click(screen.getByRole('button', { name: 'Tourner le rotor III vers la lettre suivante' }))
    expect(screen.getByRole('group', { name: 'Rotor III (droite) en position B' })).toBeInTheDocument()
  })
})
