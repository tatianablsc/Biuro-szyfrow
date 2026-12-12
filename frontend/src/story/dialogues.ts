import type { DialogueLine } from '../dialogue/DialogueBar'

export const CHAPTER_INTROS: Record<number, DialogueLine[]> = {
  1: [
    { speaker: 'langer', text: 'Bienvenue au Biuro Szyfrów. Ici, on lit les messages que l’armée allemande croit secrets.' },
    { speaker: 'langer', text: 'Depuis quelques années, ils chiffrent leurs messages radio avec une machine : Enigma.' },
    { speaker: 'rejewski', text: 'Une version commerciale de cette machine est en vente. Pour la version militaire, on ne connaît pas encore le câblage.' },
    { speaker: 'rejewski', text: 'Avant de la casser, il faut la comprendre. Prends-la en main : chaque touche allume une lampe, et les rotors tournent à chaque frappe.' },
  ],
  2: [
    { speaker: 'rejewski', text: 'Regarde le début de ces messages interceptés. Les six premières lettres cachent la clé du message, tapée deux fois.' },
    { speaker: 'rozycki', text: 'Deux fois la même clé ? Alors la 1re et la 4e lettre viennent de la même lettre de départ.' },
    { speaker: 'zygalski', text: 'Avec assez de messages du même jour, on peut relier ces lettres entre elles et former des cycles.' },
    { speaker: 'rejewski', text: 'Et la longueur de ces cycles ne dépend que de la position des rotors. Pas du tableau de connexions. C’est notre porte d’entrée.' },
  ],
  3: [
    { speaker: 'rejewski', text: 'Les cycles du jour ne dépendent que de l’ordre et de la position des rotors. Si on connaissait la structure de chaque position…' },
    { speaker: 'rozycki', text: '… il suffirait de chercher celle du jour dans une liste. Mais il y a plus de cent mille positions.' },
    { speaker: 'zygalski', text: 'À la main, c’est impossible. Il nous faut une machine pour les compter.' },
    { speaker: 'rejewski', text: 'J’en ai une idée : deux jeux de rotors reliés, et des lampes qui s’allument le long des cycles. Un cyclomètre.' },
  ],
  4: [
    { speaker: 'langer', text: 'Mauvaise nouvelle. Depuis le 15 septembre, les opérateurs choisissent eux-mêmes la position de départ et l’envoient en clair.' },
    { speaker: 'rejewski', text: 'Les cycles du jour ne servent plus à rien : chaque message a sa propre position. Le catalogue ne suffit plus.' },
    { speaker: 'zygalski', text: 'Mais la clé est toujours chiffrée deux fois. Il arrive qu’une même lettre revienne à trois lettres d’écart.' },
    { speaker: 'rozycki', text: 'Les femelles. On n’a plus qu’à les chercher.' },
  ],
}
