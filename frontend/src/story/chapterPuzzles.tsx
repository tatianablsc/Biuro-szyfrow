import { CablesPuzzle } from '../puzzles/CablesPuzzle'
import { ChainPuzzle } from '../puzzles/ChainPuzzle'
import { CribPuzzle } from '../puzzles/CribPuzzle'
import { KeySheetPuzzle } from '../puzzles/KeySheetPuzzle'
import { SteppingPuzzle } from '../puzzles/SteppingPuzzle'
import { StructurePuzzle } from '../puzzles/StructurePuzzle'
import type { StoryPuzzle } from '../puzzles/types'

export const CHAPTER_PUZZLES: Record<number, StoryPuzzle[]> = {
  1: [
    {
      id: 'ch1-feuille-de-cles',
      title: 'La feuille de clés',
      instructions:
        'Chaque jour, les opérateurs allemands règlent leur machine d’après une feuille de clés. Règle les rotors sur la position de départ indiquée, puis tape le message intercepté : les lampes donnent le texte en clair.',
      hints: [
        'Clique sur les flèches au-dessus des rotors pour les tourner jusqu’à W, A et R, de gauche à droite.',
        'Enigma est réciproque : avec le bon réglage, taper le texte chiffré redonne le texte clair.',
        'Si tu t’es trompée, utilise « Effacer la bande » pour revenir à la position de départ.',
      ],
      success: [
        { speaker: 'rejewski', text: '« Keine besonderen Ereignisse » : rien à signaler. La plupart des messages sont aussi banals que celui-ci.' },
        { speaker: 'langer', text: 'Banal, mais précieux. Un message qui se répète tous les jours, c’est déjà un indice.' },
      ],
      note: 'Fait historique : les réglages du jour étaient distribués sur des feuilles de clés mensuelles. Simplification : ici, pas d’anneaux ni de câbles.',
      render: (props) => <KeySheetPuzzle {...props} />,
    },
    {
      id: 'ch1-double-pas',
      title: 'Le double pas',
      instructions:
        'Le rotor de droite avance à chaque frappe. Quand il passe sur son encoche, il entraîne celui du milieu. Et quand celui du milieu est sur son encoche, il avance encore et entraîne celui de gauche. Trouve la position des rotors après les frappes indiquées.',
      hints: [
        'Après 1 frappe : ADU. Après 2 frappes : ADV. Le rotor III est maintenant sur son encoche V.',
        'À la 3e frappe, le rotor du milieu passe de D à E, et E est l’encoche du rotor II.',
        'À la 4e frappe, le rotor du milieu avance encore tout seul et entraîne celui de gauche.',
      ],
      success: [
        { speaker: 'rozycki', text: 'Exactement : le rotor du milieu avance deux fois de suite. C’est le double pas.' },
        { speaker: 'rejewski', text: 'Ce mouvement est entièrement mécanique et prévisible. Rien n’est aléatoire dans cette machine.' },
      ],
      note: 'Fait historique : le double pas est une particularité réelle du mécanisme d’entraînement de l’Enigma.',
      render: (props) => <SteppingPuzzle {...props} />,
    },
    {
      id: 'ch1-jamais-elle-meme',
      title: 'Jamais elle-même',
      instructions:
        'Ce bulletin météo contient le mot WETTERVORHERSAGE (prévisions météo), mais l’opérateur a écrit quelques lettres avant. Fais glisser le mot sous le message : une lettre ne peut jamais être chiffrée en elle-même. Trouve la seule place possible.',
      hints: [
        'Les cases rouges montrent une lettre du mot posée sur la même lettre chiffrée : cette place est impossible.',
        'Essaie tous les décalages de 0 à 7.',
        'Un seul décalage n’a aucune case rouge.',
      ],
      success: [
        { speaker: 'zygalski', text: 'Le réflecteur renvoie toujours le courant par un autre fil. C’est pour ça qu’une lettre ne donne jamais elle-même.' },
        { speaker: 'rejewski', text: 'Une petite faiblesse, mais réelle. Les Britanniques s’en serviront beaucoup, plus tard, pour leurs propres machines.' },
      ],
      note: 'Fait historique : cette propriété vient du réflecteur. Simplification : ce raisonnement sur un mot probable a surtout été utilisé à Bletchley Park à partir de 1940.',
      render: (props) => <CribPuzzle {...props} />,
    },
  ],  2: [
    {
      id: 'ch2-chaine',
      title: 'Une lettre en appelle une autre',
      instructions:
        'Voici les six premières lettres de 26 messages interceptés le même jour : la clé du message, chiffrée deux fois. La 1re et la 4e lettre viennent donc de la même lettre de clé. Pars de A : trouve l’indicatif qui commence par A, sa 4e lettre te dit où aller ensuite. Continue jusqu’à revenir à A.',
      hints: [
        'En bleu, la 1re lettre de chaque indicatif. En jaune, la 4e.',
        'Si l’indicatif commence par A et que sa 4e lettre est P, cherche ensuite celui qui commence par P.',
        'La chaîne finit toujours par revenir à A : c’est un cycle.',
      ],
      success: [
        { speaker: 'rejewski', text: 'Un cycle. Chaque jour, les 26 lettres se rangent en cycles comme celui-ci.' },
        { speaker: 'rozycki', text: 'Et il suffit d’une soixantaine de messages dans la journée pour les voir tous.' },
      ],
      note: 'Fait historique : de 1932 jusqu’en mai 1940, la clé de chaque message était chiffrée deux fois au début du message. Simplification : ici, 26 messages bien choisis suffisent.',
      render: (props) => <ChainPuzzle {...props} />,
    },
    {
      id: 'ch2-structure',
      title: 'La structure des cycles',
      instructions:
        'Ce tableau relie la 1re lettre à la 4e pour tous les messages du jour. Clique sur des lettres pour faire apparaître tous les cycles, puis donne la structure du jour : la longueur de chaque cycle.',
      hints: [
        'Clique sur une lettre qui n’est pas encore colorée : tout son cycle se colore.',
        'Remarque que les cycles vont toujours par paires de même longueur.',
        'Il y a quatre cycles en tout.',
      ],
      success: [
        { speaker: 'rejewski', text: 'Les cycles vont toujours par paires. Ce n’est pas un hasard, c’est un théorème sur les permutations.' },
        { speaker: 'zygalski', text: 'Et cette structure, on peut la calculer à l’avance pour chaque position des rotors.' },
      ],
      note: 'Fait historique : Rejewski a démontré que le produit de deux permutations de ce type a des cycles qui vont par paires de même longueur.',
      render: (props) => <StructurePuzzle {...props} />,
    },
    {
      id: 'ch2-cables',
      title: 'Les câbles ne changent rien',
      instructions:
        'Le tableau de connexions est la partie la plus difficile à deviner : il y a des milliards de façons de brancher les câbles. Branche et débranche-les pour voir ce qu’ils changent dans les cycles du jour.',
      hints: [
        'Compare les deux listes de cycles : les lettres ont changé.',
        'Compare maintenant la longueur de chaque cycle.',
      ],
      success: [
        { speaker: 'rejewski', text: 'Les câbles changent les lettres, jamais la longueur des cycles. On peut donc oublier les câbles et chercher la position des rotors seule.' },
        { speaker: 'langer', text: 'Voilà notre porte d’entrée. Il reste à savoir quelle structure correspond à quelle position des rotors.' },
      ],
      note: 'Fait historique : cette propriété est au cœur de la méthode de Rejewski. Elle mènera au cyclomètre et au catalogue du chapitre 3.',
      render: (props) => <CablesPuzzle {...props} />,
    },
  ],
}
