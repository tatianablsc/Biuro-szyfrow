import { CHAPTERS, type ChapterInfo } from './chapters'

const API_URL = import.meta.env.VITE_API_URL as string | undefined

export async function loadChapters(): Promise<ChapterInfo[]> {
  if (!API_URL) {
    return CHAPTERS
  }
  try {
    const summaries = (await fetchJson(`${API_URL}/api/chapters`)) as { number: number }[]
    const details = await Promise.all(summaries.map((chapter) => fetchJson(`${API_URL}/api/chapters/${chapter.number}`)))
    return details as ChapterInfo[]
  } catch {
    return CHAPTERS
  }
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`)
  }
  return response.json()
}
