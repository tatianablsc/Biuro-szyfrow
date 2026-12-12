import { CablesPuzzle } from '../puzzles/CablesPuzzle'
import { CandidatesPuzzle } from '../puzzles/CandidatesPuzzle'
import { CataloguePuzzle } from '../puzzles/CataloguePuzzle'
import { BombaPuzzle } from '../puzzles/BombaPuzzle'
import { ChainPuzzle } from '../puzzles/ChainPuzzle'
import { CribPuzzle } from '../puzzles/CribPuzzle'
import { CyclometerPuzzle } from '../puzzles/CyclometerPuzzle'
import { FemalesPuzzle } from '../puzzles/FemalesPuzzle'
import { KeySheetPuzzle } from '../puzzles/KeySheetPuzzle'
import { SteppingPuzzle } from '../puzzles/SteppingPuzzle'
import { StructurePuzzle } from '../puzzles/StructurePuzzle'
import type { StoryPuzzle } from '../puzzles/types'
import { ZygalskiPuzzle } from '../puzzles/ZygalskiPuzzle'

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
        'En cas d’erreur, utilise « Effacer la bande » pour revenir à la position de départ.',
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
        { speaker: 'zygalski', text: 'Le réflecteur renvoie toujours le courant par un autre fil. C’est pour ça qu’une lettre n’est jamais chiffrée en elle-même.' },
        { speaker: 'rejewski', text: 'Une petite faiblesse, mais réelle. Les Britanniques s’en serviront beaucoup, plus tard, pour casser Enigma.' },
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
        { speaker: 'rejewski', text: 'Les câbles changent les lettres, jamais la longueur des cycles. On peut donc oublier les câbles et ne chercher que la position des rotors.' },
        { speaker: 'langer', text: 'Voilà notre porte d’entrée. Il reste à savoir quelle structure correspond à quelle position des rotors.' },
      ],
      note: 'Fait historique : cette propriété est au cœur de la méthode de Rejewski. Elle mènera au cyclomètre et au catalogue du chapitre 3.',
      render: (props) => <CablesPuzzle {...props} />,
    },
  ],
  3: [
    {
      id: 'ch3-cyclometre',
      title: 'Le cyclomètre',
      instructions:
        'Le cyclomètre contient deux jeux de rotors reliés entre eux. Quand on le règle sur une position, ses lampes montrent la longueur des cycles. Les rotors III-I-II sont montés, ceux de gauche et du milieu sont sur A. Tourne le rotor de droite jusqu’à lire la structure cherchée.',
      hints: [
        'Chaque barre jaune est un cycle, et sa hauteur est sa longueur.',
        'Il y a 26 positions possibles pour le rotor de droite. Une seule donne 8 · 8 · 5 · 5.',
        'La bonne lettre est entre I et K.',
      ],
      success: [
        { speaker: 'rozycki', text: 'Il ne reste plus qu’à faire la même chose pour toutes les positions.' },
        { speaker: 'zygalski', text: 'Six ordres de rotors, 17 576 positions chacun. Ça fait 105 456 réglages à noter sur des fiches.' },
      ],
      note: 'Fait historique : Rejewski a conçu le cyclomètre vers le milieu des années 1930. Simplification : ici, une seule des trois structures est affichée.',
      render: (props) => <CyclometerPuzzle {...props} />,
    },
    {
      id: 'ch3-catalogue',
      title: 'Le catalogue',
      instructions:
        'Fais tourner le cyclomètre sur toutes les positions pour remplir le catalogue. Ensuite, compte la longueur des cycles du jour pour les trois paires de lettres, et cherche cette caractéristique dans le catalogue.',
      hints: [
        'Pour chaque paire, compte les lettres de chaque cycle entre parenthèses.',
        'Écris les longueurs séparées par des espaces, dans n’importe quel ordre.',
        'La 3e paire n’a que deux cycles de 13 lettres.',
      ],
      success: [
        { speaker: 'rejewski', text: 'Il a fallu environ un an pour remplir ce catalogue à la main. L’ordinateur vient de le faire en quelques secondes.' },
        { speaker: 'langer', text: 'Quatre réglages possibles au lieu de cent mille. Essayons-les.' },
      ],
      note: 'Fait historique : le catalogue des caractéristiques a demandé environ un an de travail. Simplification : les réglages des anneaux sont ignorés.',
      render: (props) => <CataloguePuzzle {...props} />,
    },
    {
      id: 'ch3-candidats',
      title: 'Le bon réglage',
      instructions:
        'Le catalogue propose quatre réglages. Essaie chacun sur l’indicatif d’un message du jour : avec le bon réglage, la clé du message apparaît deux fois de suite.',
      hints: [
        'Clique sur « Déchiffrer l’indicatif » pour chaque réglage.',
        'Cherche un résultat de la forme XYZXYZ.',
      ],
      success: [
        { speaker: 'rejewski', text: 'HGW, deux fois. On a l’ordre des rotors et leur position. Le reste n’est plus qu’une affaire de patience.' },
        { speaker: 'langer', text: 'En 1937, les Allemands changeront de réflecteur, et il faudra tout recommencer. Mais nous savons comment faire.' },
      ],
      note: 'Fait historique : le changement de réflecteur, le 1er novembre 1937, a obligé l’équipe à refaire le catalogue. Simplification : ici, les câbles du jour sont donnés.',
      render: (props) => <CandidatesPuzzle {...props} />,
    },
  ],
  4: [
    {
      id: 'ch4-femelles',
      title: 'Les femelles',
      instructions:
        'Depuis le 15 septembre 1938, chaque opérateur choisit lui-même une position de départ, l’envoie en clair, puis chiffre deux fois sa clé de message. Parfois, la même lettre apparaît en 1re et 4e position, en 2e et 5e ou en 3e et 6e : on appelle cela une femelle. Sélectionne tous les indicatifs qui en contiennent une.',
      hints: [
        'Compare la 1re lettre avec la 4e, la 2e avec la 5e et la 3e avec la 6e.',
        'Il y a quatre femelles parmi les douze indicatifs.',
      ],
      success: [
        { speaker: 'zygalski', text: 'Une femelle n’apparaît que pour certaines positions des rotors. Chacune nous dit donc quelque chose sur le réglage du jour.' },
        { speaker: 'zygalski', text: 'Et si on perçait un trou dans une feuille pour chaque position qui peut donner une femelle ?' },
      ],
      note: 'Fait historique : le nom « femelle » vient du polonais « samiczka ». Simplification : ici, les messages n’utilisent pas le tableau de connexions.',
      render: (props) => <FemalesPuzzle {...props} />,
    },
    {
      id: 'ch4-feuilles',
      title: 'Les feuilles de Zygalski',
      instructions:
        'Chaque feuille perforée correspond à un message avec une femelle. Un trou marque une position des rotors capable de produire une femelle. On empile les feuilles en les décalant selon la position envoyée en clair : seul le bon réglage des anneaux laisse passer la lumière à travers toutes les feuilles. Pose les feuilles une à une, puis clique sur le dernier trou éclairé.',
      hints: [
        'Chaque nouvelle feuille bouche une partie des trous restants.',
        'Quand un seul trou reste éclairé, clique dessus.',
      ],
      success: [
        { speaker: 'zygalski', text: 'Il reste un seul trou : le réglage des anneaux du jour. Il a fallu découper des milliers de trous à la lame de rasoir.' },
        { speaker: 'rejewski', text: 'Les feuilles demandent beaucoup de femelles. Pour aller plus vite avec seulement trois messages, j’ai une autre idée.' },
      ],
      note: 'Fait historique : les feuilles perforées ont été mises au point fin 1938, un jeu de 26 feuilles par ordre des rotors. Simplification : le rotor de gauche est fixé et une seule paire de lettres est utilisée.',
      render: (props) => <ZygalskiPuzzle {...props} />,
    },
    {
      id: 'ch4-bomba',
      title: 'La bomba',
      instructions:
        'La bomba relie trois machines Enigma, réglées avec les écarts entre les positions envoyées en clair. Elle essaie toutes les positions des rotors et s’arrête quand les trois messages donnent une femelle sur la même lettre. Trouve la lettre qui se répète dans les trois indicatifs, puis lance la bomba.',
      hints: [
        'La lettre répétée est en 1re et 4e position des trois indicatifs.',
        'Les trois indicatifs commencent par la même lettre.',
      ],
      success: [
        { speaker: 'rejewski', text: 'Elle s’est arrêtée. Une bomba trouve le réglage en environ deux heures, là où il nous fallait des jours.' },
        { speaker: 'langer', text: 'Nous en avons fait construire six, une pour chaque ordre des rotors.' },
        { speaker: 'rozycki', text: 'Mais en décembre, les Allemands ajoutent deux nouveaux rotors. Avec cinq rotors au choix, il faudrait dix fois plus de bombas.' },
      ],
      note: 'Fait historique : Rejewski a conçu la bomba à l’automne 1938, et six exemplaires ont été construits. Simplification : la vraie bomba utilisait une lettre non reliée par le tableau de connexions.',
      render: (props) => <BombaPuzzle {...props} />,
    },
  ],
}
