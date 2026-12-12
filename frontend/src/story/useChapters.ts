import { useEffect, useState } from 'react'
import { loadChapters } from './api'
import { CHAPTERS, type ChapterInfo } from './chapters'

export function useChapters(): ChapterInfo[] {
  const [chapters, setChapters] = useState<ChapterInfo[]>(CHAPTERS)
  useEffect(() => {
    let active = true
    loadChapters().then((loaded) => {
      if (active) {
        setChapters(loaded)
      }
    })
    return () => {
      active = false
    }
  }, [])
  return chapters
}
