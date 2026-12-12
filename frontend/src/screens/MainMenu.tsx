import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

export interface MenuItem {
  id: string
  label: string
}

interface MainMenuProps {
  items: MenuItem[]
  onSelect: (id: string) => void
}

export function MainMenu({ items, onSelect }: MainMenuProps) {
  const [focused, setFocused] = useState(0)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setFocused((index) => (index + 1) % items.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setFocused((index) => (index - 1 + items.length) % items.length)
      } else if (event.key === 'Enter') {
        event.preventDefault()
        onSelect(items[focused].id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [focused, items, onSelect])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 text-center">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="text-xs tracking-[0.5em] text-polish-red uppercase">Warszawa · 1932</p>
        <h1 className="font-display mt-4 text-5xl tracking-widest sm:text-7xl">Biuro Szyfrów</h1>
        <p className="mt-4 text-sm text-paper/60">Casse le code d&apos;Enigma comme les mathématiciens polonais</p>
      </motion.div>

      <nav aria-label="Menu principal">
        <ul className="flex flex-col gap-3">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                onMouseEnter={() => setFocused(index)}
                className={`font-display w-64 border px-6 py-3 text-xl tracking-widest transition-colors ${
                  focused === index ? 'border-polish-red bg-polish-red/15 text-paper' : 'border-paper/20 text-paper/70'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
