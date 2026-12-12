import { motion } from 'motion/react'
import { boardLayout } from './layout'

const LAMPS = boardLayout(84, 290, 70)

export function Lampboard({ lit }: { lit: string | null }) {
  return (
    <g>
      <rect x="70" y="238" width="760" height="222" rx="12" fill="#121110" stroke="#000" />
      {Object.entries(LAMPS).map(([letter, { x, y }]) => {
        const on = lit === letter
        return (
          <g key={letter} aria-label={`Lampe ${letter}`} data-lit={on}>
            <motion.circle
              cx={x}
              cy={y}
              r={34}
              fill="#ffc94a"
              filter="url(#glow)"
              initial={false}
              animate={{ opacity: on ? 0.85 : 0 }}
              transition={{ duration: on ? 0.05 : 0.35 }}
            />
            <circle cx={x} cy={y} r={28} fill="#0a0a09" />
            <circle cx={x} cy={y} r={25} fill={on ? 'url(#lampLit)' : 'url(#lampOff)'} />
            <text
              x={x}
              y={y + 8}
              textAnchor="middle"
              fontSize="23"
              fontWeight="bold"
              fill={on ? '#5a3900' : '#77736a'}
              className="font-display"
            >
              {letter}
            </text>
          </g>
        )
      })}
    </g>
  )
}
