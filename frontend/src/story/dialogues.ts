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
}
