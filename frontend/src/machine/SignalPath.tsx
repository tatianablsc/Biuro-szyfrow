import { motion } from 'motion/react'
import type { MachineSettings, SignalTrace } from '../enigma/machine'

const FORWARD = '#f0b429'
const BACKWARD = '#4fb3d9'
const TOP = 100
const BOTTOM = 190
const MIDDLE = (TOP + BOTTOM) / 2

interface Station {
  x: number
  title: string
  detail: string
  top?: string
  bottom?: string
}

function stationsFor(settings: MachineSettings, trace: SignalTrace | null): Station[] {
  return [
    { x: 80, title: 'Réflecteur', detail: `UKW ${settings.reflector}` },
    { x: 230, title: 'Rotor gauche', detail: settings.rotors[0], top: trace?.forward[2], bottom: trace?.backward[0] },
    { x: 380, title: 'Rotor milieu', detail: settings.rotors[1], top: trace?.forward[1], bottom: trace?.backward[1] },
    { x: 530, title: 'Rotor droit', detail: settings.rotors[2], top: trace?.forward[0], bottom: trace?.backward[2] },
    { x: 680, title: 'Tableau', detail: `${settings.plugboard.length} câble${settings.plugboard.length > 1 ? 's' : ''}`, top: trace?.afterPlugboardIn, bottom: trace?.lamp },
    { x: 830, title: 'Clavier · lampes', detail: 'entrée · sortie', top: trace?.key, bottom: trace?.lamp },
  ]
}

const FORWARD_PATH = `M 830 ${TOP} L 230 ${TOP} C 140 ${TOP}, 80 ${TOP}, 80 ${MIDDLE}`
const BACKWARD_PATH = `M 80 ${MIDDLE} C 80 ${BOTTOM}, 140 ${BOTTOM}, 230 ${BOTTOM} L 830 ${BOTTOM}`

export function SignalPath({ settings, trace, count }: { settings: MachineSettings; trace: SignalTrace | null; count: number }) {
  const stations = stationsFor(settings, trace)
  return (
    <svg viewBox="0 0 900 230" className="h-auto w-full font-mono" role="img" aria-label="Trajet du courant dans la machine">
      {stations.map((station) => (
        <g key={station.x}>
          <rect x={station.x - 62} y={52} width={124} height={170} rx={10} fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.08" />
          <text x={station.x} y={20} textAnchor="middle" fontSize="13" fill="#f4ecd8">
            {station.title}
          </text>
          <text x={station.x} y={38} textAnchor="middle" fontSize="12" fill="#8a8478">
            {station.detail}
          </text>
        </g>
      ))}
      <path d={FORWARD_PATH} stroke={FORWARD} strokeOpacity="0.15" strokeWidth="4" fill="none" />
      <path d={BACKWARD_PATH} stroke={BACKWARD} strokeOpacity="0.15" strokeWidth="4" fill="none" />
      {trace && (
        <g key={count}>
          <motion.path
            d={FORWARD_PATH}
            stroke={FORWARD}
            strokeWidth="4"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease: 'linear' }}
          />
          <motion.path
            d={BACKWARD_PATH}
            stroke={BACKWARD}
            strokeWidth="4"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.35, ease: 'linear' }}
          />
          {stations.map((station, index) => (
            <g key={station.x}>
              {station.top && <Chip x={station.x} y={TOP} letter={station.top} color={FORWARD} delay={(5 - index) * 0.07} />}
              {station.bottom && <Chip x={station.x} y={BOTTOM} letter={station.bottom} color={BACKWARD} delay={0.35 + index * 0.07} />}
            </g>
          ))}
          <Chip x={80} y={MIDDLE} letter={`${trace.forward[2]}↔${trace.reflected}`} color="#dc143c" delay={0.35} wide />
        </g>
      )}
      {!trace && (
        <text x={450} y={MIDDLE + 5} textAnchor="middle" fontSize="15" fill="#8a8478">
          Appuie sur une touche pour suivre le courant.
        </text>
      )}
      <text x={455} y={TOP - 10} fontSize="11" fill={FORWARD} textAnchor="middle">
        aller ←
      </text>
      <text x={455} y={BOTTOM + 26} fontSize="11" fill={BACKWARD} textAnchor="middle">
        retour →
      </text>
    </svg>
  )
}

function Chip({ x, y, letter, color, delay, wide = false }: { x: number; y: number; letter: string; color: string; delay: number; wide?: boolean }) {
  const width = wide ? 64 : 36
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.15 }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <rect x={x - width / 2} y={y - 18} width={width} height={36} rx={18} fill="#1f1b16" stroke={color} strokeWidth="2.5" />
      <text x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="bold" fill="#f4ecd8">
        {letter}
      </text>
    </motion.g>
  )
}
