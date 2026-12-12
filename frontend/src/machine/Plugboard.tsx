import { motion } from 'motion/react'
import { boardLayout, CABLE_COLORS } from './layout'

const SOCKETS = boardLayout(84, 818, 72)

interface PlugboardProps {
  pairs: readonly string[]
  selected: string | null
  onSocket: (letter: string) => void
}

function cablePath(a: string, b: string): string {
  const start = SOCKETS[a]
  const end = SOCKETS[b]
  const sag = 70 + Math.abs(start.x - end.x) * 0.12 + Math.abs(start.y - end.y) * 0.3
  const low = Math.min(Math.max(start.y, end.y) + sag, 1005)
  return `M ${start.x} ${start.y + 14} C ${start.x} ${Math.min(start.y + sag, low)}, ${end.x} ${Math.min(end.y + sag, low)}, ${end.x} ${end.y + 14}`
}

export function Plugboard({ pairs, selected, onSocket }: PlugboardProps) {
  const colorOf = new Map<string, string>()
  pairs.forEach((pair, index) => {
    const color = CABLE_COLORS[index % CABLE_COLORS.length]
    colorOf.set(pair[0], color)
    colorOf.set(pair[1], color)
  })

  return (
    <g>
      <rect x="40" y="750" width="820" height="262" rx="10" fill="#1d1b18" stroke="#000" />
      <rect x="40" y="750" width="820" height="262" rx="10" fill="none" stroke="#fff" strokeOpacity="0.05" />
      <text x="62" y="776" fontSize="12" letterSpacing="3" fill="#8a8478">
        STECKERBRETT · TABLEAU DE CONNEXIONS
      </text>
      {Object.entries(SOCKETS).map(([letter, { x, y }]) => {
        const color = colorOf.get(letter)
        const isSelected = selected === letter
        return (
          <g
            key={letter}
            role="button"
            tabIndex={0}
            aria-label={color ? `Prise ${letter}, câblée` : `Prise ${letter}`}
            aria-pressed={isSelected}
            className="cursor-pointer outline-none"
            onClick={() => onSocket(letter)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                event.stopPropagation()
                onSocket(letter)
              }
            }}
          >
            <rect x={x - 30} y={y - 34} width={60} height={60} rx={8} fill="transparent" />
            <text x={x} y={y - 16} textAnchor="middle" fontSize="15" fill="#d9d2bf" className="font-display">
              {letter}
            </text>
            <rect x={x - 22} y={y - 8} width={44} height={22} rx={5} fill="#0e0d0c" stroke="#4a463f" />
            <circle cx={x - 9} cy={y + 3} r={5} fill="#000" stroke="#6b665c" />
            <circle cx={x + 9} cy={y + 3} r={5} fill="#000" stroke="#6b665c" />
            {isSelected && (
              <motion.rect
                x={x - 27}
                y={y - 13}
                width={54}
                height={32}
                rx={8}
                fill="none"
                stroke="#dc143c"
                strokeWidth={3}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </g>
        )
      })}
      <g pointerEvents="none">
        {pairs.map((pair) => {
          const color = colorOf.get(pair[0])
          return (
            <motion.path
              key={pair}
              d={cablePath(pair[0], pair[1])}
              stroke={color}
              strokeWidth={6}
              strokeLinecap="round"
              fill="none"
              opacity={0.92}
              filter="url(#shadow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          )
        })}
        {pairs.flatMap((pair) =>
          [...pair].map((letter) => {
            const { x, y } = SOCKETS[letter]
            return (
              <g key={letter} filter="url(#shadow)">
                <rect x={x - 20} y={y - 7} width={40} height={22} rx={6} fill="#141312" stroke={colorOf.get(letter)} strokeWidth={2.5} />
                <rect x={x - 6} y={y + 8} width={12} height={10} rx={2} fill={colorOf.get(letter)} />
              </g>
            )
          }),
        )}
      </g>
    </g>
  )
}
