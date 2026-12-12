interface Note {
  kind: 'fact' | 'simplification'
  title: string
  text: string
}

const NOTES: Note[] = [
  {
    kind: 'fact',
    title: 'Enigma I, 1930',
    text: 'L’armée allemande adopte en 1930 l’Enigma I : trois rotors choisis parmi I, II et III, le réflecteur A et un tableau de connexions. C’est cette machine que Marian Rejewski reconstitue fin 1932 sans en avoir jamais vu un exemplaire.',
  },
  {
    kind: 'fact',
    title: 'Jamais elle-même',
    text: 'Le réflecteur renvoie le courant par un autre chemin : une lettre ne peut jamais être chiffrée en elle-même. Cette propriété servira surtout plus tard, à Bletchley Park, pour placer des mots probables dans un message.',
  },
  {
    kind: 'fact',
    title: 'Le double pas',
    text: 'Quand le rotor du milieu arrive sur son encoche, il avance une deuxième fois à la frappe suivante en entraînant le rotor de gauche. Essaie avec les rotors I-II-III sur ADU : ADV, AEW, puis BFX.',
  },
  {
    kind: 'fact',
    title: 'Le disque d’entrée',
    text: 'Sur la machine commerciale, le disque d’entrée suivait l’ordre du clavier (QWERTZ). Rejewski a deviné que la version militaire suivait simplement l’ordre alphabétique : c’était la dernière pièce qui lui manquait.',
  },
  {
    kind: 'fact',
    title: 'Plus de câbles, plus de rotors',
    text: 'L’armée utilise 6 câbles jusqu’en 1936, puis davantage ; 10 deviendra la norme pendant la guerre. Le 15 décembre 1938, les rotors IV et V arrivent : il y a alors 60 ordres de rotors possibles au lieu de 6.',
  },
  {
    kind: 'fact',
    title: 'Par groupes de cinq',
    text: 'Le texte chiffré était transmis en morse par groupes de cinq lettres. Les espaces n’existaient pas : on écrivait souvent X entre les mots et Q à la place de CH.',
  },
  {
    kind: 'simplification',
    title: 'Lettres ou nombres',
    text: 'Les rotors de l’Enigma I portaient des nombres de 01 à 26, pas des lettres. Le jeu affiche des lettres par défaut pour rester lisible ; tu peux passer aux nombres avec le bouton au-dessus de la machine.',
  },
  {
    kind: 'simplification',
    title: 'Les câbles',
    text: 'Les vrais câbles étaient tous noirs et identiques. Ici chaque câble a sa couleur pour suivre les paires, et tu peux en brancher jusqu’à 13. Le réflecteur C, apparu vers 1940, est inclus pour comparer.',
  },
]

export function HistoryNotes() {
  return (
    <section aria-labelledby="notes-title" className="space-y-4">
      <h2 id="notes-title" className="font-display text-xl tracking-wide">
        Ce qu’il faut savoir
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {NOTES.map((note) => (
          <li key={note.title} className="rounded-lg border border-paper/15 bg-black/20 p-4">
            <p className="mb-2 flex items-center gap-2 text-sm">
              <span
                className={`rounded px-2 py-0.5 text-[11px] tracking-wider uppercase ${
                  note.kind === 'fact' ? 'bg-[#2e4a3a] text-[#a5d6a7]' : 'bg-[#4a3a1e] text-[#ffcc80]'
                }`}
              >
                {note.kind === 'fact' ? 'Fait historique' : 'Simplification'}
              </span>
              <span className="font-bold">{note.title}</span>
            </p>
            <p className="text-sm leading-relaxed text-paper/75">{note.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
