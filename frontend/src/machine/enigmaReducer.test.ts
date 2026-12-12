import { positionsFromLetters, positionsToLetters } from '../enigma/machine'
import { createState, enigmaReducer, type EnigmaAction, type EnigmaState } from './enigmaReducer'
import { DEFAULT_PRESET, PRESETS } from './presets'

function run(actions: EnigmaAction[], state: EnigmaState = createState(DEFAULT_PRESET.settings, DEFAULT_PRESET.positions)): EnigmaState {
  return actions.reduce(enigmaReducer, state)
}

function typeKeys(text: string): EnigmaAction[] {
  return [...text].flatMap((key): EnigmaAction[] => [{ type: 'press', key }, { type: 'release' }])
}

describe('enigmaReducer', () => {
  it('chiffre les touches une par une et garde la bande', () => {
    const state = run(typeKeys('AAAAA'))
    expect(state.input).toBe('AAAAA')
    expect(state.output).toBe('BDZGO')
    expect(positionsToLetters(state.positions)).toBe('AAF')
  })

  it('ignore une deuxième touche tant que la première est enfoncée', () => {
    const state = run([
      { type: 'press', key: 'A' },
      { type: 'press', key: 'B' },
    ])
    expect(state.input).toBe('A')
    expect(state.pressed).toBe('A')
  })

  it('donne le même résultat en tapant un texte entier', () => {
    const state = run([{ type: 'typeText', text: 'aaa aa' }])
    expect(state.output).toBe('BDZGO')
    expect(state.trace?.lamp).toBe('O')
  })

  it('commence un nouveau message quand on tourne un rotor', () => {
    const state = run([...typeKeys('AB'), { type: 'rotate', index: 0, delta: -1 }])
    expect(state.input).toBe('')
    expect(positionsToLetters(state.startPositions)).toBe('ZAC')
    expect(state.movement).toEqual([-1, 0, 0])
  })

  it('revient à la position de départ', () => {
    const state = run([...typeKeys('HELLO'), { type: 'restart' }])
    expect(positionsToLetters(state.positions)).toBe('AAA')
    expect(state.output).toBe('')
  })

  it('échange deux rotors quand on choisit un rotor déjà monté', () => {
    const state = run([{ type: 'setRotor', index: 0, rotor: 'III' }])
    expect(state.settings.rotors).toEqual(['III', 'II', 'I'])
  })

  it('branche et débranche les câbles', () => {
    const plugged = run([
      { type: 'plug', a: 'A', b: 'M' },
      { type: 'plug', a: 'A', b: 'Q' },
    ])
    expect(plugged.settings.plugboard).toEqual(['AQ'])
    expect(run([{ type: 'unplug', letter: 'Q' }], plugged).settings.plugboard).toEqual([])
  })

  it('déchiffre le message du manuel de 1930', () => {
    const preset = PRESETS.find((p) => p.id === 'manual-1930')!
    const state = run([
      { type: 'load', settings: preset.settings, positions: preset.positions },
      { type: 'typeText', text: preset.ciphertext! },
    ])
    expect(state.output).toBe('FEINDLIQEINFANTERIEKOLONNEBEOBAQTETXANFANGSUEDAUSGANGBAERWALDEXENDEDREIKMOSTWAERTSNEUSTADT')
    expect(positionsToLetters(state.startPositions)).toBe('ABL')
  })

  it('règle les anneaux', () => {
    const state = run([0, 1, 2].map((index): EnigmaAction => ({ type: 'setRing', index, ring: 1 })).concat(typeKeys('AAAAA')))
    expect(state.settings.rings).toEqual(positionsFromLetters('BBB'))
    expect(state.output).toBe('EWTYX')
  })
})
