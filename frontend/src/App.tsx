const PIONEERS = ['Marian Rejewski', 'Jerzy Różycki', 'Henryk Zygalski']

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-ink p-8 font-mono text-paper">
      <header className="text-center">
        <p className="text-sm tracking-[0.4em] text-polish-red uppercase">Warszawa · 1932</p>
        <h1 className="mt-4 text-5xl font-bold tracking-widest">Biuro Szyfrów</h1>
        <p className="mt-4 max-w-xl text-lg">
          Casse le code d&apos;Enigma comme les mathématiciens polonais.
        </p>
      </header>
      <ul aria-label="Mathématiciens du Biuro Szyfrów" className="flex flex-wrap justify-center gap-4">
        {PIONEERS.map((name) => (
          <li key={name} className="rounded border border-paper/30 px-4 py-2">
            {name}
          </li>
        ))}
      </ul>
      <p className="text-sm opacity-60">En construction : la machine arrive bientôt.</p>
    </main>
  )
}

export default App
