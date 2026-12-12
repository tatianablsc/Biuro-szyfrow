export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function toIndex(letter: string): number {
  const index = ALPHABET.indexOf(letter.toUpperCase())
  if (index === -1) {
    throw new Error(`Lettre invalide : ${letter}`)
  }
  return index
}

export function toLetter(index: number): string {
  return ALPHABET[mod(index, 26)]
}

export function mod(value: number, modulus: number): number {
  return ((value % modulus) + modulus) % modulus
}

export function isLetter(value: string): boolean {
  return value.length === 1 && ALPHABET.includes(value.toUpperCase())
}
