import { motion } from 'motion/react'
import { boardLayout } from './layout'

const KEYS = boardLayout(84, 530, 78)

interface KeyboardProps {
  pressed: string | null
  onPress: (letter: string) => void
  onRelease: () => void
}

export function Keyboard({ pressed, onPress, onRelease }: KeyboardProps) {
  return (
    <g>
      {Object.entries(KEYS).map(([letter, { x, y }]) => {
        const down = pressed === letter
        return (
          <g
            key={letter}
            role="button"
            aria-label={`Touche ${letter}`}
            aria-pressed={down}
            className="cursor-pointer touch-none select-none"
            onPointerDown={() => onPress(letter)}
            onPointerUp={onRelease}
            onPointerCancel={onRelease}
            onPointerLeave={onRelease}
          >
            <ellipse cx={x} cy={y + 10} rx={30} ry={14} fill="#000" opacity="0.55" />
            <motion.g initial={false} animate={{ y: down ? 6 : 0 }} transition={{ duration: 0.06 }}>
              <line x1={x} x2={x} y1={y} y2={y + 22} stroke="#3c3c3c" strokeWidth="8" />
              <circle cx={x} cy={y} r={30} fill="url(#keyRim)" />
              <circle cx={x} cy={y} r={25} fill="url(#keycap)" />
              <text x={x} y={y + 8} textAnchor="middle" fontSize="24" fill="#f4ecd8" className="font-display" pointerEvents="none">
                {letter}
              </text>
            </motion.g>
          </g>
        )
      })}
    </g>
  )
}
