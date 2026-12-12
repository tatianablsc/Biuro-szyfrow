import { useState, type ReactNode } from 'react'
import { ALPHABET } from '../enigma/alphabet'
import { REFLECTOR_NAMES, REFLECTORS, ROTOR_NAMES, type ReflectorName, type RotorName } from '../enigma/components'
import { parsePlugboard, plugboardError, type MachineSettings } from '../enigma/machine'
import type { EnigmaAction } from './enigmaReducer'
import { positionLabel, type LabelMode } from './layout'

const ROLES = ['Gauche', 'Milieu', 'Droite']

interface SettingsPanelProps {
  settings: MachineSettings
  labelMode: LabelMode
  dispatch: (action: EnigmaAction) => void
}

export function SettingsPanel({ settings, labelMode, dispatch }: SettingsPanelProps) {
  return (
    <section aria-labelledby="settings-title" className="space-y-5">
      <h2 id="settings-title" className="font-display text-xl tracking-wide">
        Réglage de la machine
      </h2>

      <Field label="Réflecteur" german="Umkehrwalze">
        <div className="flex gap-2">
          {REFLECTOR_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={settings.reflector === name}
              title={`Réflecteur ${name} : ${REFLECTORS[name].inService}`}
              onClick={() => dispatch({ type: 'setReflector', reflector: name as ReflectorName })}
              className="w-12 rounded border border-paper/25 py-1.5 text-lg transition hover:border-paper/60 aria-pressed:border-polish-red aria-pressed:bg-polish-red/20"
            >
              {name}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Ordre des rotors" german="Walzenlage">
        <div className="grid grid-cols-3 gap-2">
          {settings.rotors.map((rotor, index) => (
            <label key={index} className="flex flex-col gap-1 text-xs text-paper/60">
              {ROLES[index]}
              <select
                value={rotor}
                onChange={(event) => dispatch({ type: 'setRotor', index, rotor: event.target.value as RotorName })}
                className="rounded border border-paper/25 bg-ink px-2 py-1.5 text-base text-paper"
              >
                {ROTOR_NAMES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </Field>

      <Field label="Réglage des anneaux" german="Ringstellung">
        <div className="grid grid-cols-3 gap-2">
          {settings.rings.map((ring, index) => (
            <label key={index} className="flex flex-col gap-1 text-xs text-paper/60">
              {ROLES[index]}
              <select
                value={ring}
                onChange={(event) => dispatch({ type: 'setRing', index, ring: Number(event.target.value) })}
                className="rounded border border-paper/25 bg-ink px-2 py-1.5 text-base text-paper"
              >
                {[...ALPHABET].map((_, value) => (
                  <option key={value} value={value}>
                    {positionLabel(value, labelMode)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </Field>

      <Field label="Câbles du tableau" german="Steckerverbindungen">
        <PlugboardInput key={settings.plugboard.join(' ')} pairs={settings.plugboard} dispatch={dispatch} />
      </Field>
    </section>
  )
}

function Field({ label, german, children }: { label: string; german: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-sm">
        {label} <span className="text-paper/45 italic">· {german}</span>
      </p>
      {children}
    </div>
  )
}

function PlugboardInput({ pairs, dispatch }: { pairs: readonly string[]; dispatch: (action: EnigmaAction) => void }) {
  const [text, setText] = useState(pairs.join(' '))
  const parsed = parsePlugboard(text)
  const error = plugboardError(parsed)
  return (
    <form
      className="space-y-1"
      onSubmit={(event) => {
        event.preventDefault()
        if (!error) {
          dispatch({ type: 'setPlugboard', pairs: parsed })
        }
      }}
    >
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          onBlur={() => !error && parsed.join(' ') !== pairs.join(' ') && dispatch({ type: 'setPlugboard', pairs: parsed })}
          aria-label="Paires du tableau de connexions"
          aria-invalid={error !== null}
          placeholder="AM FI NV"
          spellCheck={false}
          className="min-w-0 flex-1 rounded border border-paper/25 bg-ink px-2 py-1.5 tracking-widest uppercase aria-invalid:border-polish-red"
        />
        <button type="submit" className="rounded border border-paper/25 px-3 hover:border-paper/60">
          OK
        </button>
      </div>
      <p className={`text-xs ${error ? 'text-[#ff6b81]' : 'text-paper/45'}`}>
        {error ?? 'Tu peux aussi cliquer sur deux prises en bas de la machine.'}
      </p>
    </form>
  )
}
