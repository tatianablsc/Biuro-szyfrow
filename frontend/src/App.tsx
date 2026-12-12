import { useCallback, useState } from 'react'
import { Sandbox } from './machine/Sandbox'
import { ChapterScreen } from './screens/ChapterScreen'
import { ChapterSelect } from './screens/ChapterSelect'
import { ChapterTitleCard } from './screens/ChapterTitleCard'
import { MainMenu, type MenuItem } from './screens/MainMenu'
import type { ChapterInfo } from './story/chapters'
import { useChapters } from './story/useChapters'
import { Atmosphere } from './ui/Atmosphere'
import { GameFrame } from './ui/GameFrame'

type Screen =
  | { name: 'menu' }
  | { name: 'chapters' }
  | { name: 'title'; chapter: ChapterInfo }
  | { name: 'chapter'; chapter: ChapterInfo }
  | { name: 'sandbox' }

const MENU: MenuItem[] = [
  { id: 'story', label: 'Mode histoire' },
  { id: 'sandbox', label: 'Bac à sable' },
]

const PIONEERS = ['Marian Rejewski', 'Jerzy Różycki', 'Henryk Zygalski']

function App() {
  return (
    <>
      <Atmosphere />
      <Screens />
    </>
  )
}

function Screens() {
  const [screen, setScreen] = useState<Screen>({ name: 'menu' })
  const chapters = useChapters()

  const onMenu = useCallback((id: string) => setScreen(id === 'story' ? { name: 'chapters' } : { name: 'sandbox' }), [])

  if (screen.name === 'menu') {
    return (
      <GameFrame>
        <div className="flex flex-1 flex-col font-mono text-paper">
          <MainMenu items={MENU} onSelect={onMenu} />
          <Footer />
        </div>
      </GameFrame>
    )
  }

  if (screen.name === 'chapters') {
    return (
      <GameFrame
        eyebrow="Archiwum · Teczki"
        title="Mode histoire"
        actions={
          <button type="button" onClick={() => setScreen({ name: 'menu' })} className="btn-ghost">
            Retour au menu
          </button>
        }
      >
        <div className="font-mono text-paper">
          <ChapterSelect chapters={chapters} onOpen={(chapter) => setScreen({ name: 'title', chapter })} />
        </div>
      </GameFrame>
    )
  }

  if (screen.name === 'title') {
    const chapter = screen.chapter
    return (
      <div className="min-h-screen font-mono text-paper">
        <ChapterTitleCard chapter={chapter} onContinue={() => setScreen({ name: 'chapter', chapter })} />
      </div>
    )
  }

  if (screen.name === 'chapter') {
    return (
      <div className="font-mono text-paper">
        <ChapterScreen chapter={screen.chapter} onBack={() => setScreen({ name: 'chapters' })} />
      </div>
    )
  }

  return (
    <GameFrame
      eyebrow="Bac à sable"
      title="La machine Enigma"
      actions={
        <button type="button" onClick={() => setScreen({ name: 'menu' })} className="btn-ghost">
          Retour au menu
        </button>
      }
    >
      <main className="mx-auto max-w-7xl px-6 py-8 font-mono text-paper">
        <Sandbox />
      </main>
    </GameFrame>
  )
}

function Footer() {
  return (
    <footer className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-ink/[0.07] px-6 py-4 text-xs text-paper/55 sm:px-10">
      <ul aria-label="Mathématiciens du Biuro Szyfrów" className="flex flex-wrap gap-2">
        {PIONEERS.map((name) => (
          <li key={name} className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1">
            {name}
          </li>
        ))}
      </ul>
      <a href="https://github.com/tatianablsc/Biuro-szyfrow" className="rounded-full px-3 py-1 hover:bg-ink/5 hover:text-paper">
        Code source sur GitHub
      </a>
    </footer>
  )
}

export default App
