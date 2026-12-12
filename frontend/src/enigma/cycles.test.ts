import { cycleStructure, cyclesOf, dailyProducts, permutationAt } from './cycles'
import type { MachineSettings } from './machine'

const SETTINGS: MachineSettings = { reflector: 'B', rotors: ['II', 'I', 'III'], rings: [0, 0, 0], plugboard: [] }

describe('Cycles de Rejewski', () => {
  it('chaque position chiffre par une permutation sans point fixe et réciproque', () => {
    const permutation = permutationAt(SETTINGS, [3, 7, 11], 2)
    for (let i = 0; i < 26; i++) {
      const letter = String.fromCharCode(65 + i)
      const image = permutation[i]
      expect(image).not.toBe(letter)
      expect(permutation[image.charCodeAt(0) - 65]).toBe(letter)
    }
  })

  it('les cycles d’un produit vont toujours par paires de même longueur', () => {
    for (const product of dailyProducts(SETTINGS, [3, 7, 11])) {
      const counts = new Map<number, number>()
      for (const length of cycleStructure(product)) {
        counts.set(length, (counts.get(length) ?? 0) + 1)
      }
      for (const count of counts.values()) {
        expect(count % 2).toBe(0)
      }
    }
  })

  it('la structure des cycles ne dépend pas du tableau de connexions', () => {
    const withCables: MachineSettings = { ...SETTINGS, plugboard: ['AQ', 'EZ', 'RT', 'LO', 'MX', 'BK'] }
    const plain = dailyProducts(SETTINGS, [3, 7, 11]).map(cycleStructure)
    const cabled = dailyProducts(withCables, [3, 7, 11]).map(cycleStructure)
    expect(cabled).toEqual(plain)
  })

  it('les cycles couvrent les 26 lettres une seule fois', () => {
    const [ad] = dailyProducts(SETTINGS, [3, 7, 11])
    expect(cyclesOf(ad).join('').split('').sort().join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
  })
})

describe('Catalogue des caractéristiques', () => {
  it('le calcul rapide donne la même structure que le moteur complet', async () => {
    const { characteristicAt } = await import('./catalogue')
    const products = dailyProducts(SETTINGS, [3, 7, 11]).map((product) => cycleStructure(product).join('.'))
    expect(characteristicAt({ rotors: SETTINGS.rotors, reflector: 'B' }, [3, 7, 11])).toBe(products.join(' / '))
  })
})
