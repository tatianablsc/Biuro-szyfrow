import referenceMessages from '../../../test-vectors/enigma-reference-messages.json'
import { ALPHABET } from './alphabet'
import { REFLECTORS, ROTORS, type ReflectorName, type RotorName } from './components'
import {
  encipherText,
  groupByFive,
  normalizeText,
  parsePlugboard,
  plugboardError,
  positionsFromLetters,
  positionsToLetters,
  pressKey,
  stepRotors,
  validateSettings,
  type MachineSettings,
  type Positions,
} from './machine'

function settingsFor(message: (typeof referenceMessages)[number]): MachineSettings {
  return {
    reflector: message.reflector as ReflectorName,
    rotors: message.rotors as unknown as [RotorName, RotorName, RotorName],
    rings: positionsFromLetters(message.rings),
    plugboard: parsePlugboard(message.plugboard),
  }
}

const basic: MachineSettings = {
  reflector: 'B',
  rotors: ['I', 'II', 'III'],
  rings: [0, 0, 0],
  plugboard: [],
}

describe('câblages historiques', () => {
  it.each(Object.values(ROTORS))('le rotor $name est une permutation des 26 lettres', (rotor) => {
    expect([...rotor.wiring].sort().join('')).toBe(ALPHABET)
  })

  it.each(Object.values(REFLECTORS))('le réflecteur $name relie les lettres par paires, sans point fixe', (reflector) => {
    for (const [index, letter] of [...reflector.wiring].entries()) {
      expect(letter).not.toBe(ALPHABET[index])
      expect(reflector.wiring[ALPHABET.indexOf(letter)]).toBe(ALPHABET[index])
    }
  })
})

describe('messages de référence', () => {
  it.each(referenceMessages)('$name', (message) => {
    const settings = settingsFor(message)
    const start = positionsFromLetters(message.start)
    expect(encipherText(settings, start, message.plaintext).output).toBe(message.ciphertext)
    expect(encipherText(settings, start, message.ciphertext).output).toBe(message.plaintext)
  })
})

describe('avancement des rotors', () => {
  it('fait toujours avancer le rotor de droite', () => {
    expect(positionsToLetters(stepRotors(basic.rotors, positionsFromLetters('AAA')))).toBe('AAB')
  })

  it('entraîne le rotor du milieu quand le rotor de droite passe son encoche', () => {
    expect(positionsToLetters(stepRotors(basic.rotors, positionsFromLetters('AAV')))).toBe('ABW')
  })

  it('reproduit le double pas du rotor du milieu', () => {
    let positions: Positions = positionsFromLetters('ADU')
    const seen: string[] = []
    for (let i = 0; i < 4; i++) {
      positions = stepRotors(basic.rotors, positions)
      seen.push(positionsToLetters(positions))
    }
    expect(seen).toEqual(['ADV', 'AEW', 'BFX', 'BFY'])
  })

  it('fait le tour complet en 16 900 frappes', () => {
    let positions: Positions = [0, 0, 0]
    const visited = new Set<string>()
    for (let i = 0; i < 16900; i++) {
      positions = stepRotors(basic.rotors, positions)
      visited.add(positionsToLetters(positions))
    }
    expect(positionsToLetters(positions)).toBe('AAA')
    expect(visited.size).toBe(16900)
  })
})

describe('propriétés de la machine', () => {
  it('ne chiffre jamais une lettre en elle-même', () => {
    let positions: Positions = [0, 0, 0]
    for (let i = 0; i < 2000; i++) {
      for (const letter of ALPHABET) {
        expect(pressKey(basic, positions, letter).trace.lamp).not.toBe(letter)
      }
      positions = stepRotors(basic.rotors, positions)
    }
  })

  it('est réciproque : le même réglage chiffre et déchiffre', () => {
    const settings: MachineSettings = { ...basic, plugboard: ['QW', 'ER', 'TZ'] }
    const start = positionsFromLetters('RJS')
    const secret = encipherText(settings, start, 'Rejewski a casse Enigma en decembre 1932').output
    expect(encipherText(settings, start, secret).output).toBe('REJEWSKIACASSEENIGMAENDECEMBRE')
  })

  it('suit le signal étape par étape', () => {
    const { trace, positions } = pressKey(basic, [0, 0, 0], 'A')
    expect(positionsToLetters(positions)).toBe('AAB')
    expect(trace).toEqual({
      key: 'A',
      afterPlugboardIn: 'A',
      forward: ['C', 'D', 'F'],
      reflected: 'S',
      backward: ['S', 'E', 'B'],
      lamp: 'B',
    })
  })
})

describe('tableau de connexions', () => {
  it('lit des paires écrites librement', () => {
    expect(parsePlugboard('am, fi  nv-ps')).toEqual(['AM', 'FI', 'NV', 'PS'])
  })

  it('refuse une lettre utilisée deux fois', () => {
    expect(plugboardError(['AB', 'BC'])).toMatch('B')
  })

  it('refuse plus de 13 câbles', () => {
    expect(plugboardError(Array.from({ length: 14 }, () => 'AB'))).not.toBeNull()
  })

  it('refuse deux fois le même rotor', () => {
    expect(validateSettings({ ...basic, rotors: ['I', 'I', 'III'] })).not.toBeNull()
  })
})

describe('mise en forme du texte', () => {
  it('retire les accents, les espaces et la ponctuation', () => {
    expect(normalizeText('Różycki, Zygalski & Rejewski !')).toBe('ROZYCKIZYGALSKIREJEWSKI')
    expect(normalizeText('Łódź, Straße')).toBe('LODZSTRASSE')
  })

  it('regroupe le texte par cinq lettres', () => {
    expect(groupByFive('GCDSEAHUGWTQ')).toBe('GCDSE AHUGW TQ')
  })
})
