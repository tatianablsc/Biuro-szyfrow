import { motion } from 'motion/react'
import type { Character } from './characters'

interface PortraitProps {
  character: Character
  talking: boolean
}

export function Portrait({ character, talking }: PortraitProps) {
  const { hair, skin, glasses, mustache, cap } = character
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`Portrait de ${character.name}`} className="h-full w-full">
      <rect width="100" height="100" fill="#2b251d" />
      <path d="M18 100 C20 78 34 70 50 70 C66 70 80 78 82 100 Z" fill="#3d4a3a" />
      <path d="M42 70 L50 82 L58 70 Z" fill="#f4ecd8" />
      <path d="M48 72 L50 92 L52 72 Z" fill="#7a1e24" />
      <rect x="43" y="58" width="14" height="14" fill={skin} />
      <ellipse cx="50" cy="44" rx="20" ry="23" fill={skin} />
      {cap ? (
        <g>
          <path d="M28 34 C30 18 70 18 72 34 Z" fill="#4b5a3c" />
          <rect x="26" y="32" width="48" height="5" rx="2" fill="#2f3a26" />
          <circle cx="50" cy="27" r="3" fill="#d9b44a" />
        </g>
      ) : (
        <path d="M29 40 C27 22 42 16 52 18 C64 19 74 26 71 40 C66 30 56 27 46 28 C38 29 32 33 29 40 Z" fill={hair} />
      )}
      <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }} style={{ originY: '44px' }}>
        <circle cx="42" cy="44" r="2.2" fill="#1f1b16" />
        <circle cx="58" cy="44" r="2.2" fill="#1f1b16" />
      </motion.g>
      {glasses && (
        <g fill="none" stroke="#1f1b16" strokeWidth="1.4">
          <circle cx="42" cy="44" r="6" />
          <circle cx="58" cy="44" r="6" />
          <path d="M48 44 L52 44" />
        </g>
      )}
      <path d="M36 37 L46 36 M54 36 L64 37" stroke={hair} strokeWidth="2" strokeLinecap="round" />
      {mustache && <path d="M42 57 C46 54 54 54 58 57 C54 56 46 56 42 57 Z" fill={hair} stroke={hair} strokeWidth="2" />}
      <motion.ellipse
        cx="50"
        cy="60"
        rx="5"
        fill="#7a2e2e"
        animate={talking ? { ry: [1, 3, 1.5, 2.5, 1] } : { ry: 1 }}
        transition={talking ? { duration: 0.35, repeat: Infinity } : { duration: 0.1 }}
      />
    </svg>
  )
}
