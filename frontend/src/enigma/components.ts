export type RotorName = 'I' | 'II' | 'III' | 'IV' | 'V'
export type ReflectorName = 'A' | 'B' | 'C'

export interface RotorSpec {
  name: RotorName
  wiring: string
  notch: string
  introduced: string
}

export interface ReflectorSpec {
  name: ReflectorName
  wiring: string
  inService: string
}

export const ROTORS: Record<RotorName, RotorSpec> = {
  I: { name: 'I', wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q', introduced: '1930' },
  II: { name: 'II', wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E', introduced: '1930' },
  III: { name: 'III', wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V', introduced: '1930' },
  IV: { name: 'IV', wiring: 'ESOVPZJAYQUIRHXLNFTGKDCMWB', notch: 'J', introduced: 'décembre 1938' },
  V: { name: 'V', wiring: 'VZBRGITYUPSDNHLXAWMJQOFECK', notch: 'Z', introduced: 'décembre 1938' },
}

export const REFLECTORS: Record<ReflectorName, ReflectorSpec> = {
  A: { name: 'A', wiring: 'EJMZALYXVBWFCRQUONTSPIKHGD', inService: 'jusqu’en 1937' },
  B: { name: 'B', wiring: 'YRUHQSLDPXNGOKMIEBFZCWVJAT', inService: 'à partir de novembre 1937' },
  C: { name: 'C', wiring: 'FVPJIAOYEDRZXWGCTKUQSBNMHL', inService: 'brièvement, vers 1940' },
}

export const ROTOR_NAMES = Object.keys(ROTORS) as RotorName[]
export const REFLECTOR_NAMES = Object.keys(REFLECTORS) as ReflectorName[]
