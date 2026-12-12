import { useState } from 'react'
import { groupByFive, positionsToLetters, type Positions } from '../enigma/machine'
import type { EnigmaAction } from './enigmaReducer'

interface TapeProps {
  input: string
  output: string
  startPositions: Positions
  dispatch: (action: EnigmaAction) => void
}

export function Tape({ input, output, startPositions, dispatch }: TapeProps) {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)

  return (
    <section aria-labelledby="tape-title" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="tape-title" className="font-display text-xl tracking-wide">
          Message
        </h2>
        <p className="text-xs text-paper/55">
          Départ : <span className="tracking-[0.3em] text-paper">{positionsToLetters(startPositions)}</span> · {input.length} lettre
          {input.length > 1 ? 's' : ''}
        </p>
      </div>

      <TapeLine label="Touches frappées" text={input} testId="tape-input" />
      <TapeLine label="Lampes allumées" text={output} testId="tape-output" highlight />

      <div className="flex flex-wrap gap-2 text-sm">
        <button
          type="button"
          disabled={!output}
          onClick={async () => {
            await navigator.clipboard?.writeText(groupByFive(output))
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
          className="rounded border border-paper/25 px-3 py-1.5 hover:border-paper/60 disabled:opacity-40"
        >
          {copied ? 'Copié' : 'Copier les lampes'}
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'restart' })}
          className="rounded border border-paper/25 px-3 py-1.5 hover:border-paper/60"
        >
          Revenir au départ
        </button>
      </div>

      <form
        className="space-y-2"
        onSubmit={(event) => {
          event.preventDefault()
          dispatch({ type: 'typeText', text: draft })
          setDraft('')
        }}
      >
        <label htmlFor="draft" className="text-sm">
          Faire passer un texte entier
        </label>
        <textarea
          id="draft"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={3}
          placeholder="Colle un texte ou un message chiffré"
          className="w-full rounded border border-paper/25 bg-ink p-2 text-sm"
        />
        <button type="submit" disabled={!draft.trim()} className="rounded bg-polish-red px-3 py-1.5 text-sm text-white hover:brightness-110 disabled:opacity-40">
          Taper ce texte sur la machine
        </button>
      </form>
    </section>
  )
}

function TapeLine({ label, text, testId, highlight = false }: { label: string; text: string; testId: string; highlight?: boolean }) {
  return (
    <div>
      <p className="mb-1 text-xs tracking-widest text-paper/55 uppercase">{label}</p>
      <p
        data-testid={testId}
        className={`min-h-12 rounded border border-paper/15 bg-black/30 px-3 py-2 text-lg tracking-[0.25em] break-words ${highlight ? 'text-[#ffd66b]' : 'text-paper'}`}
      >
        {groupByFive(text) || <span className="text-paper/30">—</span>}
      </p>
    </div>
  )
}
