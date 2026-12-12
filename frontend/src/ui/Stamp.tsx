import { motion } from 'motion/react'
import { useEffect } from 'react'
import { playStamp } from './sounds'

interface StampProps {
  text: string
  color?: 'red' | 'green' | 'ink'
  rotate?: number
  animated?: boolean
  sound?: boolean
  className?: string
}

const COLORS = {
  red: 'border-[#d0425f] text-[#d0425f]',
  green: 'border-[#6fbf66] text-[#6fbf66]',
  ink: 'border-ink/60 text-ink/60',
}

export function Stamp({ text, color = 'red', rotate = -8, animated = false, sound = false, className = '' }: StampProps) {
  useEffect(() => {
    if (animated && sound) {
      const timer = window.setTimeout(playStamp, 180)
      return () => window.clearTimeout(timer)
    }
  }, [animated, sound])

  return (
    <motion.span
      aria-hidden="true"
      initial={animated ? { scale: 2.4, opacity: 0, rotate: rotate - 12 } : false}
      animate={{ scale: 1, opacity: 0.85, rotate }}
      transition={{ type: 'spring', stiffness: 420, damping: 18, delay: animated ? 0.1 : 0 }}
      className={`stamp pointer-events-none inline-block border-[3px] px-3 py-1 font-display text-sm tracking-[0.25em] uppercase select-none ${COLORS[color]} ${className}`}
    >
      {text}
    </motion.span>
  )
}
