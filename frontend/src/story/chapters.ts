export interface ChapterInfo {
  number: number
  title: string
  period: string
  historyMd: string
}

export const PLAYABLE_CHAPTERS = [1, 2, 3, 4]

export const CHAPTERS: ChapterInfo[] = [
  {
    number: 1,
    title: 'La machine',
    period: 'Années 1920–1930',
    historyMd:
      'À la fin des années 1920, l’armée allemande adopte une version militaire de la machine Enigma. Chaque lettre tapée traverse un tableau de connexions, trois rotors et un réflecteur, puis allume une lampe. Les rotors tournent à chaque frappe, si bien que la même lettre ne donne presque jamais le même résultat deux fois de suite.',
  },
  {
    number: 2,
    title: 'La faille',
    period: '1932',
    historyMd:
      'En septembre 1932, Marian Rejewski entre au Biuro Szyfrów, à Varsovie, et commence peu après à travailler sur Enigma. Les opérateurs allemands chiffrent deux fois de suite la clé de chaque message, au début du message. Rejewski s’aperçoit que cette répétition laisse des traces mesurables, et il les décrit avec la théorie des permutations.',
  },
  {
    number: 3,
    title: 'Le catalogue',
    period: 'Milieu des années 1930',
    historyMd:
      'Pour retrouver chaque jour l’ordre et la position des rotors, l’équipe polonaise construit le cyclomètre et dresse un catalogue des structures de cycles possibles. Le travail est long, mais une fois le catalogue terminé, une comparaison suffit à réduire fortement les réglages à essayer.',
  },
  {
    number: 4,
    title: 'Les nouvelles méthodes',
    period: '1938',
    historyMd:
      'En 1938, les Allemands changent leurs procédures et le catalogue ne suffit plus. Henryk Zygalski invente des feuilles perforées que l’on superpose pour faire apparaître le bon réglage, et Rejewski conçoit la bomba, une machine qui teste les positions des rotors de façon automatique.',
  },
  {
    number: 5,
    title: 'La transmission',
    period: 'Juillet 1939',
    historyMd:
      'Fin juillet 1939, quelques semaines avant l’invasion de la Pologne, les cryptologues polonais réunissent leurs homologues britanniques et français à Pyry, près de Varsovie. Ils leur présentent leurs méthodes et leur remettent des copies de la machine Enigma qu’ils ont reconstruite.',
  },
]
