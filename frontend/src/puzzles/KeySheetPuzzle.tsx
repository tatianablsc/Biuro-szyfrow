import { groupByFive } from '../enigma/machine'
import { KEY_SHEET_CIPHERTEXT, KEY_SHEET_DAY, KEY_SHEET_PLAINTEXT, KEY_SHEET_ROWS, KEY_SHEET_SETTINGS } from './chapter1Data'
import { AnswerForm } from './AnswerForm'
import { PlayableMachine } from './PlayableMachine'
import type { PuzzleProps } from './types'

export function KeySheetPuzzle({ onSolved }: PuzzleProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="paper p-4">
          <p className="text-xs tracking-[0.3em] text-ink/60 uppercase">Schlüsseltafel · feuille de clés</p>
          <p className="mt-1 text-xs text-ink/50">Rotors I · II · III, réflecteur B, aucun câble, pour tout le mois.</p>
          <table className="font-display mt-3 w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-ink/55">
                <th className="font-normal">Tag (jour)</th>
                <th className="font-normal">Grundstellung</th>
              </tr>
            </thead>
            <tbody>
              {KEY_SHEET_ROWS.map((row) => (
                <tr key={row.day} className="border-t border-ink/10">
                  <td className="py-1">{row.day}</td>
                  <td className="py-1 tracking-[0.3em]">{row.start}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="panel p-4">
          <p className="text-xs tracking-[0.3em] text-paper/60 uppercase">Message intercepté</p>
          <p className="mt-1 text-xs text-paper/50">Funkspruch vom {KEY_SHEET_DAY}. Dezember 1930, 07.40 Uhr</p>
          <p className="mt-2 tracking-[0.25em]">{groupByFive(KEY_SHEET_CIPHERTEXT)}</p>
        </div>
      </div>
      <PlayableMachine settings={KEY_SHEET_SETTINGS} positions={[0, 0, 0]} />
      <AnswerForm expected={KEY_SHEET_PLAINTEXT} label="Message en clair" onSolved={onSolved} />
    </div>
  )
}
