import { useState } from 'react'
import type { Catalogue } from '../enigma/catalogue'
import { buildCatalogues, cachedCatalogues, DAY3_CHARACTERISTIC, DAY3_CYCLES, lookUp, parseStructure, type CatalogueEntry } from './chapter3Data'
import type { PuzzleProps } from './types'

const LABELS = ['1re et 4e lettre', '2e et 5e lettre', '3e et 6e lettre']

export function CataloguePuzzle({ onSolved }: PuzzleProps) {
  const [built, setBuilt] = useState<Catalogue[] | null>(cachedCatalogues)
  const [progress, setProgress] = useState<number | null>(null)
  const [entries, setEntries] = useState(['', '', ''])
  const [results, setResults] = useState<CatalogueEntry[] | null>(null)

  const build = () => {
    setProgress(0)
    buildCatalogues(setProgress).then((catalogues) => {
      setBuilt(catalogues)
      setProgress(null)
    })
  }

  const search = () => {
    if (!built) {
      return
    }
    const characteristic = entries.map(parseStructure).join(' / ')
    const found = lookUp(built, characteristic)
    setResults(found)
    if (characteristic === DAY3_CHARACTERISTIC) {
      onSolved()
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 border border-paper/20 bg-black/30 p-4 text-sm lg:grid-cols-3">
        {DAY3_CYCLES.map((cycles, index) => (
          <div key={LABELS[index]}>
            <p className="text-xs tracking-[0.2em] text-paper/60 uppercase">{LABELS[index]}</p>
            <p className="mt-1 font-mono break-all text-paper/90">{cycles.map((cycle) => `(${cycle})`).join(' ')}</p>
          </div>
        ))}
      </div>

      {!built && progress === null && (
        <button type="button" onClick={build} className="bg-polish-red px-4 py-2 text-white hover:brightness-110">
          Faire tourner le cyclomètre sur les 105 456 positions
        </button>
      )}
      {progress !== null && (
        <div className="space-y-1">
          <div className="h-3 w-full bg-paper/10">
            <div className="h-3 bg-[#f0b429]" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <p className="text-sm text-paper/60">Le catalogue se remplit : {Math.round(progress * 100)} %</p>
        </div>
      )}

      {built && (
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault()
            search()
          }}
        >
          <p className="text-sm text-paper/70">Le catalogue est prêt. Entre la longueur des cycles du jour, par exemple « 13 13 ».</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {LABELS.map((label, index) => (
              <label key={label} className="flex flex-col gap-1 text-sm text-paper/70">
                {label}
                <input
                  value={entries[index]}
                  onChange={(event) => setEntries(entries.map((value, i) => (i === index ? event.target.value : value)))}
                  className="border border-paper/30 bg-black/40 px-3 py-2 text-paper outline-none focus:border-polish-red"
                />
              </label>
            ))}
          </div>
          <button type="submit" className="bg-polish-red px-4 py-2 text-white hover:brightness-110">
            Chercher dans le catalogue
          </button>
        </form>
      )}

      {results && (
        <div className="text-sm">
          {results.length === 0 ? (
            <p role="alert" className="text-polish-red">
              Aucune position du catalogue n&apos;a cette caractéristique. Recompte les cycles.
            </p>
          ) : (
            <ul aria-label="Positions trouvées" className="space-y-1">
              {results.map((entry) => (
                <li key={entry.order.join('') + entry.ground} className="font-mono">
                  Rotors {entry.order.join('-')} · position {entry.ground}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
