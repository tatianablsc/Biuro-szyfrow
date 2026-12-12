import { AnimatePresence, motion } from 'motion/react'
import { REFLECTORS } from '../enigma/components'
import { isAtNotch, type MachineSettings, type Positions, type Triple } from '../enigma/machine'
import { positionLabel, type LabelMode } from './layout'
import type { Movement } from './enigmaReducer'

const ROTOR_X = [330, 450, 570]
const ROTOR_ROLES = ['gauche', 'milieu', 'droite']
const NOTCH_TEXT = ['', 'encoche : double pas', 'encoche : entraîne le voisin']
const WINDOW_CENTER = 122
const LETTER_STEP = 38

interface RotorBayProps {
  settings: MachineSettings
  positions: Positions
  movement: Triple<Movement>
  labelMode: LabelMode
  onRotate: (index: number, delta: 1 | -1) => void
}

export function RotorBay({ settings, positions, movement, labelMode, onRotate }: RotorBayProps) {
  return (
    <g>
      <rect x="60" y="36" width="780" height="176" rx="14" fill="url(#plate)" stroke="#000" strokeOpacity="0.6" />
      <rect x="60" y="36" width="780" height="176" rx="14" fill="none" stroke="#fff" strokeOpacity="0.06" />
      <EndBlock x={170} title="UKW" value={settings.reflector} caption={`réflecteur ${REFLECTORS[settings.reflector].name}`} />
      <EndBlock x={730} title="ETW" value="ABC" caption="disque d’entrée" small />
      {settings.rotors.map((rotor, index) => (
        <Rotor
          key={index}
          x={ROTOR_X[index]}
          name={rotor}
          role={ROTOR_ROLES[index]}
          position={positions[index]}
          movement={movement[index]}
          notchText={index > 0 && isAtNotch(rotor, positions[index]) ? NOTCH_TEXT[index] : null}
          labelMode={labelMode}
          onRotate={(delta) => onRotate(index, delta)}
        />
      ))}
    </g>
  )
}

function EndBlock({ x, title, value, caption, small = false }: { x: number; title: string; value: string; caption: string; small?: boolean }) {
  return (
    <g>
      <rect x={x - 55} y={66} width={110} height={112} rx={10} fill="#1b1a17" stroke="#55514a" />
      <text x={x} y={90} textAnchor="middle" fontSize="13" letterSpacing="4" fill="#a39e92">
        {title}
      </text>
      <text x={x} y={small ? 136 : 142} textAnchor="middle" fontSize={small ? 22 : 40} fontWeight="bold" fill="#f4ecd8" className="font-display">
        {value}
      </text>
      <text x={x} y={166} textAnchor="middle" fontSize="11" fill="#7d786d">
        {caption}
      </text>
    </g>
  )
}

interface RotorProps {
  x: number
  name: string
  role: string
  position: number
  movement: Movement
  notchText: string | null
  labelMode: LabelMode
  onRotate: (delta: 1 | -1) => void
}

function Rotor({ x, name, role, position, movement, notchText, labelMode, onRotate }: RotorProps) {
  const clipId = `rotor-window-${x}`
  const label = positionLabel(position, labelMode)
  return (
    <g role="group" aria-label={`Rotor ${name} (${role}) en position ${label}`}>
      <text x={x} y={58} textAnchor="middle" fontSize="15" fill="#d9d2bf" className="font-display" letterSpacing="2">
        {name}
      </text>
      <clipPath id={clipId}>
        <rect x={x - 34} y={WINDOW_CENTER - 52} width={68} height={104} rx={8} />
      </clipPath>
      <rect x={x - 38} y={WINDOW_CENTER - 56} width={76} height={112} rx={10} fill="#0d0c0b" />
      <g clipPath={`url(#${clipId})`}>
        <rect x={x - 34} y={WINDOW_CENTER - 52} width={68} height={104} fill="url(#drum)" />
        <AnimatePresence initial={false}>
          <motion.g
            key={`${position}-${labelMode}`}
            initial={{ y: movement * LETTER_STEP, opacity: 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          >
            {[-2, -1, 0, 1, 2].map((offset) => (
              <text
                key={offset}
                x={x}
                y={WINDOW_CENTER + offset * LETTER_STEP + 10}
                textAnchor="middle"
                fontSize={offset === 0 ? 30 : 22}
                fontWeight="bold"
                fill={offset === 0 ? '#1f1b16' : '#6f6758'}
                className="font-display"
              >
                {positionLabel(position + offset, labelMode)}
              </text>
            ))}
          </motion.g>
        </AnimatePresence>
        <rect x={x - 34} y={WINDOW_CENTER - 52} width={68} height={104} fill="url(#drum)" opacity="0.25" pointerEvents="none" />
      </g>
      <line x1={x - 36} x2={x - 26} y1={WINDOW_CENTER} y2={WINDOW_CENTER} stroke="#dc143c" strokeWidth="3" />
      <line x1={x + 26} x2={x + 36} y1={WINDOW_CENTER} y2={WINDOW_CENTER} stroke="#dc143c" strokeWidth="3" />
      <Thumbwheel x={x + 54} />
      <RotateButton x={x + 54} y={WINDOW_CENTER - 44} direction={-1} name={name} onRotate={onRotate} />
      <RotateButton x={x + 54} y={WINDOW_CENTER + 44} direction={1} name={name} onRotate={onRotate} />
      <text x={x} y={WINDOW_CENTER + 78} textAnchor="middle" fontSize="11" fill={notchText ? '#ff6b81' : '#7d786d'}>
        {notchText ?? role}
      </text>
    </g>
  )
}

function Thumbwheel({ x }: { x: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 8} y={WINDOW_CENTER - 30} width={16} height={60} rx={4} fill="url(#thumbwheel)" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x - 7} x2={x + 7} y1={WINDOW_CENTER - 26 + i * 6.5} y2={WINDOW_CENTER - 26 + i * 6.5} stroke="#000" strokeOpacity="0.55" />
      ))}
    </g>
  )
}

function RotateButton({ x, y, direction, name, onRotate }: { x: number; y: number; direction: 1 | -1; name: string; onRotate: (delta: 1 | -1) => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Tourner le rotor ${name} vers ${direction === 1 ? 'la lettre suivante' : 'la lettre précédente'}`}
      className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-polish-red"
      onClick={() => onRotate(direction)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          event.stopPropagation()
          onRotate(direction)
        }
      }}
    >
      <circle cx={x} cy={y} r={13} fill="#2c2a26" stroke="#6b665c" className="transition-colors hover:fill-[#45413a]" />
      <path
        d={direction === -1 ? `M ${x - 5} ${y + 3} L ${x} ${y - 3} L ${x + 5} ${y + 3}` : `M ${x - 5} ${y - 3} L ${x} ${y + 3} L ${x + 5} ${y - 3}`}
        stroke="#f4ecd8"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        pointerEvents="none"
      />
    </g>
  )
}
