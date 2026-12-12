import { Sandbox } from './machine/Sandbox'

const PIONEERS = ['Marian Rejewski', 'Jerzy Różycki', 'Henryk Zygalski']

function App() {
  return (
    <div className="min-h-screen font-mono text-paper">
      <header className="border-b border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-6 py-6">
          <div>
            <p className="text-xs tracking-[0.4em] text-polish-red uppercase">Warszawa · 1932</p>
            <h1 className="font-display mt-2 text-4xl tracking-widest">Biuro Szyfrów</h1>
          </div>
          <p className="max-w-md text-sm text-paper/70">
            Casse le code d&apos;Enigma comme les mathématiciens polonais. Pour commencer, prends la machine en main : tape sur ton clavier
            ou clique sur les touches.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Sandbox />
      </main>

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
    </div>
  )
}

export default App
