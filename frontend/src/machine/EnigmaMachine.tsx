import type { MachineSettings, Positions, Triple } from '../enigma/machine'
import type { Movement } from './enigmaReducer'
import { Keyboard } from './Keyboard'
import { Lampboard } from './Lampboard'
import { MACHINE_WIDTH, type LabelMode } from './layout'
import { MachineDefs } from './MachineDefs'
import { Plugboard } from './Plugboard'
import { RotorBay } from './RotorBay'

const MACHINE_HEIGHT = 1070

interface EnigmaMachineProps {
  settings: MachineSettings
  positions: Positions
  movement: Triple<Movement>
  pressed: string | null
  lit: string | null
  selectedSocket: string | null
  labelMode: LabelMode
  onPress: (letter: string) => void
  onRelease: () => void
  onRotate: (index: number, delta: 1 | -1) => void
  onSocket: (letter: string) => void
}

export function EnigmaMachine(props: EnigmaMachineProps) {
  return (
    <svg
      viewBox={`0 0 ${MACHINE_WIDTH} ${MACHINE_HEIGHT}`}
      className="h-auto w-full font-mono select-none"
      role="application"
      aria-label="Machine Enigma"
    >
      <MachineDefs />
      <rect width={MACHINE_WIDTH} height={MACHINE_HEIGHT} rx="26" fill="url(#wood)" />
      <rect width={MACHINE_WIDTH} height={MACHINE_HEIGHT} rx="26" fill="url(#woodGrain)" />
      <rect x="18" y="18" width={MACHINE_WIDTH - 36} height={MACHINE_HEIGHT - 36} rx="16" fill="url(#body)" stroke="#000" strokeWidth="2" />
      {[
        [34, 34],
        [MACHINE_WIDTH - 34, 34],
        [34, MACHINE_HEIGHT - 34],
        [MACHINE_WIDTH - 34, MACHINE_HEIGHT - 34],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="6" fill="#8d877b" />
          <line x1={cx - 4} x2={cx + 4} y1={cy} y2={cy} stroke="#3d3a34" strokeWidth="1.5" />
        </g>
      ))}
      <RotorBay
        settings={props.settings}
        positions={props.positions}
        movement={props.movement}
        labelMode={props.labelMode}
        onRotate={props.onRotate}
      />
      <Lampboard lit={props.lit} />
      <Keyboard pressed={props.pressed} onPress={props.onPress} onRelease={props.onRelease} />
      <Plugboard pairs={props.settings.plugboard} selected={props.selectedSocket} onSocket={props.onSocket} />
    </svg>
  )
}
