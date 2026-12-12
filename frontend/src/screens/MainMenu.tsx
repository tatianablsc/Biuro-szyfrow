import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { CipherTicker } from '../ui/CipherTicker'
import { RotorWheels } from '../ui/RotorWheels'
import { playKeyClick } from '../ui/sounds'
import { Stamp } from '../ui/Stamp'

export interface MenuItem {
  id: string
  label: string
}

interface MainMenuProps {
  items: MenuItem[]
  onSelect: (id: string) => void
}

const DESCRIPTIONS: Record<string, string> = {
  story: 'Cinq chapitres, de 1932 à 1939',
  sandbox: 'La machine Enigma, en accès libre',
}

export function MainMenu({ items, onSelect }: MainMenuProps) {
  const [focused, setFocused] = useState(0)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        playKeyClick()
        setFocused((index) => (index + 1) % items.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        playKeyClick()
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
    <div className="flex flex-1 flex-col">
      <div className="grid flex-1 items-center gap-10 px-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:px-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-10">
          <div className="space-y-5">
            <span className="chip">Warszawa · 1932</span>
            <h1 className="font-display text-5xl leading-none tracking-wide text-paper  sm:text-7xl">
              Biuro Szyfrów
            </h1>
            <p className="max-w-md text-base leading-relaxed text-paper/70">
              Casse le code d&apos;Enigma comme les mathématiciens polonais
            </p>
          </div>

          <nav aria-label="Menu principal">
            <ul className="flex max-w-md flex-col gap-3">
              {items.map((item, index) => {
                const active = focused === index
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <button
                      type="button"
                      aria-label={item.label}
                      onClick={() => onSelect(item.id)}
                      onMouseEnter={() => {
                        if (!active) {
                          playKeyClick()
                        }
                        setFocused(index)
                      }}
                      className={`group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                        active
                          ? 'border-polish-red/60 bg-gradient-to-r from-polish-red/25 to-polish-red/5 shadow-[0_12px_30px_rgb(220_20_60_/_0.25)]'
                          : 'border-ink/10 bg-ink/[0.03] hover:bg-ink/[0.06]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg transition-colors ${
                          active ? 'bg-polish-red text-white' : 'bg-ink/10 text-paper/70'
                        }`}
                      >
                        {index === 0 ? '▶' : '⚙'}
                      </span>
                      <span className="flex-1">
                        <span className="font-display block text-xl text-paper">{item.label}</span>
                        <span className="block text-xs text-paper/55">{DESCRIPTIONS[item.id]}</span>
                      </span>
                      <span aria-hidden="true" className={`text-paper/50 transition-transform ${active ? 'translate-x-1 text-paper' : ''}`}>
                        →
                      </span>
                    </button>
                  </motion.li>
                )
              })}
            </ul>
          </nav>

          <p className="text-xs tracking-[0.2em] text-paper/40">↑ ↓ pour choisir · Entrée pour valider</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden aspect-square w-full max-w-lg justify-self-center lg:block"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(220_20_60_/_0.22),transparent_65%)]" />
          <div className="absolute inset-[8%] rounded-full border border-ink/10 bg-[radial-gradient(circle_at_35%_30%,#2a2830,#131318_70%)] shadow-[inset_0_2px_0_rgb(255_255_255_/_0.06),0_30px_60px_rgb(0_0_0_/_0.6)]" />
          <RotorWheels className="absolute inset-[14%] text-[#b9b9c2]/80" vertical />
          <Stamp text="Ściśle tajne" rotate={-14} animated className="absolute top-[4%] right-[2%]" />
        </motion.div>
      </div>
      <CipherTicker />
    </div>
  )
}
