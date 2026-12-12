import { useCallback, useState } from 'react'
import { Sandbox } from './machine/Sandbox'
import { ChapterScreen } from './screens/ChapterScreen'
import { ChapterSelect } from './screens/ChapterSelect'
import { ChapterTitleCard } from './screens/ChapterTitleCard'
import { MainMenu, type MenuItem } from './screens/MainMenu'
import type { ChapterInfo } from './story/chapters'
import { useChapters } from './story/useChapters'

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
  const [screen, setScreen] = useState<Screen>({ name: 'menu' })
  const chapters = useChapters()

  const onMenu = useCallback((id: string) => setScreen(id === 'story' ? { name: 'chapters' } : { name: 'sandbox' }), [])

  if (screen.name === 'menu') {
    return (
      <div className="min-h-screen font-mono text-paper">
        <MainMenu items={MENU} onSelect={onMenu} />
        <Footer />
      </div>
    )
  }

  if (screen.name === 'chapters') {
    return (
      <div className="min-h-screen font-mono text-paper">
        <ChapterSelect
          chapters={chapters}
          onOpen={(chapter) => setScreen({ name: 'title', chapter })}
          onBack={() => setScreen({ name: 'menu' })}
        />
      </div>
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
      <div className="min-h-screen font-mono text-paper">
        <ChapterScreen chapter={screen.chapter} onBack={() => setScreen({ name: 'chapters' })} />
      </div>
    )
  }

  return (
    <div className="min-h-screen font-mono text-paper">
      <header className="border-b border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-6 py-6">
          <div>
            <p className="text-xs tracking-[0.4em] text-polish-red uppercase">Bac à sable</p>
            <h2 className="font-display mt-2 text-4xl tracking-widest">La machine Enigma</h2>
          </div>
          <button type="button" onClick={() => setScreen({ name: 'menu' })} className="text-sm text-paper/60 underline-offset-4 hover:underline">
            Retour au menu
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Sandbox />
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-paper/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-paper/60">
        <ul aria-label="Mathématiciens du Biuro Szyfrów" className="flex flex-wrap gap-3">
          {PIONEERS.map((name) => (
            <li key={name} className="rounded border border-paper/20 px-3 py-1">
              {name}
            </li>
          ))}
        </ul>
        <a href="https://github.com/tatianablsc/Biuro-szyfrow" className="underline-offset-4 hover:underline">
          Code source sur GitHub
        </a>
      </div>
    </footer>
  )
}

export default App
