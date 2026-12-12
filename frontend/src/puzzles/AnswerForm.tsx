import { useState } from 'react'
import { normalizeText } from '../enigma/machine'

interface AnswerFormProps {
  expected: string
  label: string
  onSolved: () => void
}

export function AnswerForm({ expected, label, onSolved }: AnswerFormProps) {
  const [value, setValue] = useState('')
  const [wrong, setWrong] = useState(false)

  return (
    <form
      className="flex flex-wrap items-end gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (normalizeText(value) === normalizeText(expected)) {
          setWrong(false)
          onSolved()
        } else {
          setWrong(true)
        }
      }}
    >
      <label className="flex min-w-64 flex-1 flex-col gap-1 text-sm text-paper/70">
        {label}
        <input
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            setWrong(false)
          }}
          className="field px-3 py-2 tracking-[0.2em] uppercase "
        />
      </label>
      <button type="submit" className="btn-primary px-4 py-2">
        Valider
      </button>
      {wrong && (
        <p role="alert" className="w-full text-sm text-polish-red">
          Ce n&apos;est pas ça. Vérifie le réglage et réessaie.
        </p>
      )}
    </form>
  )
}
