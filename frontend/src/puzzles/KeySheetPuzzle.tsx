import { groupByFive } from '../enigma/machine'
import { KEY_SHEET_CIPHERTEXT, KEY_SHEET_PLAINTEXT, KEY_SHEET_SETTINGS, KEY_SHEET_START } from './chapter1Data'
import { AnswerForm } from './AnswerForm'
import { PlayableMachine } from './PlayableMachine'
import type { PuzzleProps } from './types'

export function KeySheetPuzzle({ onSolved }: PuzzleProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-paper/20 bg-paper p-4 text-ink">
          <p className="text-xs tracking-[0.3em] text-ink/60 uppercase">Feuille de clés</p>
          <dl className="font-display mt-2 grid grid-cols-2 gap-1 text-sm">
            <dt>Rotors</dt>
            <dd>I · II · III</dd>
            <dt>Réflecteur</dt>
            <dd>B</dd>
            <dt>Câbles</dt>
            <dd>aucun</dd>
            <dt>Position de départ</dt>
            <dd className="tracking-[0.3em]">{KEY_SHEET_START}</dd>
          </dl>
        </div>
        <div className="border border-paper/20 bg-black/30 p-4">
          <p className="text-xs tracking-[0.3em] text-paper/60 uppercase">Message intercepté</p>
          <p className="mt-2 tracking-[0.25em]">{groupByFive(KEY_SHEET_CIPHERTEXT)}</p>
        </div>
      </div>
      <PlayableMachine settings={KEY_SHEET_SETTINGS} positions={[0, 0, 0]} />
      <AnswerForm expected={KEY_SHEET_PLAINTEXT} label="Message en clair" onSolved={onSolved} />
    </div>
  )
}
