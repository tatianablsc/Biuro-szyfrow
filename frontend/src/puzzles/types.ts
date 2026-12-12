import type { ReactNode } from 'react'
import type { DialogueLine } from '../dialogue/DialogueBar'

export interface PuzzleProps {
  onSolved: () => void
}

export interface StoryPuzzle {
  id: string
  title: string
  instructions: string
  hints: DialogueLine[]
  success: DialogueLine[]
  note?: string
  render: (props: PuzzleProps) => ReactNode
}
