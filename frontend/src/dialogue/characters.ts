export type CharacterId = 'rejewski' | 'rozycki' | 'zygalski' | 'langer' | 'ciezki'

export interface Character {
  id: CharacterId
  name: string
  role: string
  voice: number
  hair: string
  skin: string
  glasses: boolean
  mustache: boolean
  cap: boolean
}

export const CHARACTERS: Record<CharacterId, Character> = {
  rejewski: {
    id: 'rejewski',
    name: 'Marian Rejewski',
    role: 'Mathématicien',
    voice: 340,
    hair: '#3b2a1e',
    skin: '#e9c9a5',
    glasses: true,
    mustache: false,
    cap: false,
  },
  rozycki: {
    id: 'rozycki',
    name: 'Jerzy Różycki',
    role: 'Mathématicien',
    voice: 420,
    hair: '#6b4a2b',
    skin: '#f0d2ae',
    glasses: false,
    mustache: false,
    cap: false,
  },
  zygalski: {
    id: 'zygalski',
    name: 'Henryk Zygalski',
    role: 'Mathématicien',
    voice: 280,
    hair: '#2a2420',
    skin: '#e5c39c',
    glasses: true,
    mustache: true,
    cap: false,
  },
  langer: {
    id: 'langer',
    name: 'Gwido Langer',
    role: 'Chef du Biuro Szyfrów',
    voice: 200,
    hair: '#8a8a8a',
    skin: '#e2bf98',
    glasses: false,
    mustache: true,
    cap: true,
  },
  ciezki: {
    id: 'ciezki',
    name: 'Maksymilian Ciężki',
    role: 'Chef de la section allemande',
    voice: 240,
    hair: '#4a3a2c',
    skin: '#e8c7a0',
    glasses: false,
    mustache: false,
    cap: true,
  },
}
