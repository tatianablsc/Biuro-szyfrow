import { positionsFromLetters, type MachineSettings, type Positions } from '../enigma/machine'

export interface Preset {
  id: string
  name: string
  description: string
  settings: MachineSettings
  positions: Positions
  ciphertext?: string
}

export const PRESETS: Preset[] = [
  {
    id: 'base',
    name: 'Machine de base',
    description: 'Rotors I, II, III, réflecteur B, aucun câble, tout sur A.',
    settings: { reflector: 'B', rotors: ['I', 'II', 'III'], rings: [0, 0, 0], plugboard: [] },
    positions: [0, 0, 0],
  },
  {
    id: 'manual-1930',
    name: 'Manuel de 1930',
    description:
      'Le réglage d’exemple du manuel d’utilisation de l’armée allemande : rotors II, I, III, anneaux 24-13-22, six câbles, départ ABL.',
    settings: {
      reflector: 'A',
      rotors: ['II', 'I', 'III'],
      rings: positionsFromLetters('XMV'),
      plugboard: ['AM', 'FI', 'NV', 'PS', 'TU', 'WZ'],
    },
    positions: positionsFromLetters('ABL'),
    ciphertext:
      'GCDSE AHUGW TQGRK VLFGX UCALX VYMIG MMNMF DXTGN VHVRM MEVOU YFZSL RHDRR XFJWC FHUHM UNZEF RDISI KBGPM YVXUZ',
  },
]

export const DEFAULT_PRESET = PRESETS[0]
