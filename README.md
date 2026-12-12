# Biuro Szyfrów - En construction

Jeu web sur le cassage d'Enigma par les mathématiciens polonais : on prend en main la machine, puis on refait pas à pas le raisonnement de Marian Rejewski, Jerzy Różycki et Henryk Zygalski, qui ont cassé Enigma dès décembre 1932 au Biuro Szyfrów, le bureau du chiffre polonais.

Projet personnel, Bachelor informatique, ECE.

Le jeu est en ligne : https://tatianablsc.github.io/Biuro-szyfrow/

## Aperçu

<p align="center">
  <img src="docs/captures/machine.jpg" width="720" alt="La machine Enigma du bac à sable" />
</p>

## Le mode histoire

Le jeu s'ouvre sur un menu principal : mode histoire ou bac à sable. Chaque chapitre commence par un écran noir avec son numéro et sa période, puis un document d'archive raconte le contexte. Les cryptologues polonais apparaissent dans une barre de dialogue en haut de l'écran : un portrait dessiné en SVG, le texte qui s'écrit lettre par lettre, et un petit bruit de voix synthétisé avec la Web Audio API. Les dialogues sont imaginés, mais les personnes et les faits qu'ils racontent sont réels. Le jeu tient dans un écran cadré, sans page qui défile : un bandeau en haut avec le chapitre en cours, la liste des énigmes sur le côté et le mini-jeu au centre. Les documents d'archive sont tapés à la machine, les énigmes résolues reçoivent un tampon en polonais (« Rozszyfrowano »), les indices s'affichent sur des notes adhésives et chaque bouton fait un petit bruit de touche. Les chapitres 1 à 4 sont jouables, le chapitre 5 arrivera ensuite.

Le chapitre 1 contient trois mini-jeux :

| Énigme | Ce que fait le joueur |
|---|---|
| **La feuille de clés** | Régler les rotors d'après une feuille de clés et déchiffrer un message sur la machine |
| **Le double pas** | Prévoir la position des rotors après quelques frappes, en tenant compte des encoches |
| **Jamais elle-même** | Faire glisser un mot probable sous un message chiffré pour trouver la seule place où aucune lettre ne tombe sur elle-même |

Le chapitre 2 refait le raisonnement de Marian Rejewski sur les clés de message répétées :

| Énigme | Ce que fait le joueur |
|---|---|
| **Une lettre en appelle une autre** | Suivre la 1re et la 4e lettre des indicatifs interceptés pour former un cycle |
| **La structure des cycles** | Faire apparaître tous les cycles du jour et donner leur structure |
| **Les câbles ne changent rien** | Constater que le tableau de connexions change les lettres des cycles, mais jamais leur longueur |

Le calcul des cycles est dans `frontend/src/enigma/cycles.ts`. Ses tests vérifient les deux propriétés utilisées par Rejewski : les cycles vont par paires de même longueur, et leur structure ne dépend pas du tableau de connexions.

Le chapitre 3 reconstruit le catalogue des caractéristiques :

| Énigme | Ce que fait le joueur |
|---|---|
| **Le cyclomètre** | Tourner un rotor jusqu'à ce que les lampes montrent la structure de cycles cherchée |
| **Le catalogue** | Faire calculer la caractéristique des 105 456 positions (6 ordres de rotors × 17 576 positions), puis y chercher celle du jour |
| **Le bon réglage** | Essayer les quelques réglages trouvés sur l'indicatif d'un message, jusqu'à voir la clé apparaître deux fois |

Le catalogue est calculé dans le navigateur par `frontend/src/enigma/catalogue.ts`, en quelques secondes, là où l'équipe polonaise a mis environ un an. Un test reconstruit le catalogue complet et vérifie qu'il donne exactement les réglages proposés au joueur.

Chaque énigme propose des indices progressifs. Tant que le backend n'est pas en ligne, les énigmes résolues sont gardées dans le navigateur (`localStorage`) et les réponses sont vérifiées côté navigateur.

Les chapitres sont chargés depuis l'API si la variable `VITE_API_URL` est définie. Sinon, le site utilise une copie intégrée, ce qui permet de jouer sans backend.

## La machine

Le bac à sable est une machine Enigma complète, dessinée en SVG, avec laquelle on chiffre et déchiffre ses propres messages.

| Partie | Ce qu'on peut faire |
|---|---|
| **Rotors** | Choisir les trois rotors parmi I à V, les tourner avec les flèches et régler les anneaux. Les rotors avancent à chaque frappe, avec le double pas du rotor du milieu. |
| **Réflecteur** | Choisir le réflecteur A, B ou C. |
| **Clavier et lampes** | Taper sur le clavier de l'ordinateur ou cliquer sur les touches. La lampe reste allumée tant que la touche est enfoncée. |
| **Tableau de connexions** | Brancher jusqu'à 13 câbles en cliquant sur deux prises, ou les écrire (`AM FI NV`). |
| **Trajet du courant** | Voir la lettre à chaque étape : tableau, trois rotors, réflecteur, puis le retour jusqu'à la lampe. |
| **Message** | Les touches frappées et les lampes allumées, par groupes de cinq lettres. On peut aussi faire passer un texte entier d'un coup. |

Deux réglages sont prêts à charger : une machine de base, et le réglage d'exemple du manuel d'utilisation allemand de 1930, avec son message chiffré à déchiffrer.

Sous la machine, des fiches expliquent le contexte historique. Chaque fiche indique s'il s'agit d'un fait historique ou d'une simplification faite pour le jeu (par exemple, les rotors de l'Enigma I portaient des nombres de 01 à 26 : le jeu affiche des lettres par défaut, avec un bouton pour passer aux nombres).

## Le moteur Enigma

Le moteur existe en deux versions qui donnent exactement les mêmes résultats :

| Version | Dossier | Rôle |
|---|---|---|
| **TypeScript** | `frontend/src/enigma` | Fait tourner la machine dans le navigateur |
| **Java** | `backend/src/main/java/pl/biuroszyfrow/enigma` | Prépare les messages des énigmes et vérifie les réponses côté serveur |

Les deux reprennent les câblages historiques des rotors I à V et des réflecteurs A, B et C.

Pour vérifier qu'ils sont justes, les tests chiffrent des messages dont on connaît le résultat. Ils sont rangés dans `test-vectors/enigma-reference-messages.json` et les deux moteurs sont testés avec ce même fichier :

| Message | Réglage |
|---|---|
| `AAAAA` donne `BDZGO` | Rotors I-II-III, réflecteur B, tout sur A |
| Exemple du manuel de 1930 | Rotors II-I-III, réflecteur A, anneaux 24-13-22, 6 câbles, départ ABL |
| Message de l'opération Barbarossa (1941) | Rotors II-IV-V, réflecteur B, anneaux 02-21-12, 10 câbles, départ BLA |

D'autres tests vérifient le double pas (ADU, ADV, AEW, BFX), le tour complet des rotors en 16 900 frappes, et qu'une lettre n'est jamais chiffrée en elle-même. Chaque message est aussi déchiffré, pour vérifier qu'on retrouve bien le texte d'origine.

## Comptes et connexion

L'API permet de créer un compte et de se connecter. Le serveur renvoie alors un jeton JWT, valable 7 jours, à joindre aux requêtes suivantes dans l'en-tête `Authorization: Bearer <jeton>`.

| Route | Accès | Ce qu'elle fait |
|---|---|---|
| `POST /api/auth/register` | Tout le monde | Crée un compte joueur et renvoie un jeton |
| `POST /api/auth/login` | Tout le monde | Vérifie le mot de passe et renvoie un jeton |
| `GET /api/me` | Connecté | Renvoie le profil du compte connecté |
| `GET /api/admin/users` | Administrateur | Liste les comptes |

Les mots de passe sont enregistrés hachés avec BCrypt, jamais en clair. Il y a deux rôles, joueur et administrateur. Le compte administrateur est créé au démarrage si les variables `ADMIN_USERNAME` et `ADMIN_PASSWORD` sont définies.

## Chapitres et énigmes

Les chapitres et les énigmes sont servis par l'API. On peut les consulter et répondre sans compte.

| Route | Accès | Ce qu'elle fait |
|---|---|---|
| `GET /api/chapters` | Tout le monde | Liste les cinq chapitres |
| `GET /api/chapters/{numéro}` | Tout le monde | Texte historique du chapitre et liste de ses énigmes |
| `GET /api/puzzles/{id}` | Tout le monde | Consigne et message chiffré d'une énigme |
| `GET /api/puzzles/{id}/hints/{n}` | Tout le monde | Indice n° n |
| `POST /api/puzzles/{id}/answer` | Tout le monde | Vérifie une réponse et renvoie seulement juste ou faux |
| `GET /api/me/progress` | Connecté | Progression par chapitre, score total et énigme où reprendre |
| `DELETE /api/me/progress` | Connecté | Remet la progression à zéro |
| `/api/admin/puzzles` et `/api/admin/chapters` | Administrateur | Créer, modifier et supprimer les énigmes, modifier le texte des chapitres |

Le réglage secret d'une énigme (réflecteur, rotors, anneaux, position de départ, câbles) et sa solution ne quittent jamais le serveur. Quand un administrateur crée une énigme, il donne le réglage et le texte clair, et c'est le moteur Java qui calcule le message chiffré. Un test appelle toutes les routes publiques et vérifie qu'aucune réponse ne contient le réglage ou la solution.

Chaque chapitre aura son propre mini-jeu. Une énigme a donc un type (déchiffrement, cycles, catalogue, feuilles de Zygalski, bomba, dialogue...) et un champ `config` en JSON, où l'on range ce dont le mini-jeu a besoin pour s'afficher. Une énigme peut utiliser la machine Enigma ou non. Si elle ne l'utilise pas, l'administrateur donne directement la réponse attendue.

## Progression

Sans compte, on peut jouer, mais rien n'est enregistré. Avec un compte, le serveur retient pour chaque énigme les indices demandés, les mauvaises réponses, la date de résolution et le score.

Une énigme rapporte 100 points. Chaque indice en retire 20 et chaque mauvaise réponse 5, sans descendre sous 10. Une fois l'énigme résolue, le score ne bouge plus. Pour chaque chapitre, `GET /api/me/progress` indique la première énigme pas encore résolue, pour reprendre là où on s'est arrêté.

## Ce qui est prévu

Le jeu suivra la chronologie réelle en cinq chapitres :

| Chapitre | Période | Ce que fait le joueur |
|---|---|---|
| 1. La machine | 1930 | Comprendre la machine en l'utilisant |
| 2. La faille | 1932 | Repérer la clé de message répétée et en déduire les cycles de Rejewski |
| 3. Le catalogue | Milieu des années 1930 | Comparer les cycles au catalogue du cyclomètre |
| 4. Les nouvelles méthodes | 1938 | Repérer les femelles, superposer les feuilles de Zygalski, lancer une bomba |
| 5. La transmission | Juillet 1939 | La réunion de Pyry avec les Britanniques et les Français |

Avec aussi des comptes, la progression sauvegardée, un défi du jour avec classement, et un mode course à deux joueurs en temps réel.

Avancement :

- [x] Phase 0 : mise en place du dépôt, Docker Compose, Flyway, intégration continue
- [x] Phase 1 : moteur Enigma, machine interactive, bac à sable, mise en ligne
- [x] Phase 2 : moteur Java, comptes, API des énigmes, progression
- [ ] Phase 3 : chapitres 1 et 2
- [ ] Phase 4 : chapitres 3 à 5
- [ ] Phase 5 : défi du jour, mode course, profil
- [ ] Phase 6 : finitions, tests de bout en bout, version anglaise

## Technologies

Frontend : React, TypeScript, Vite, Tailwind CSS, SVG et Motion pour les animations, Vitest et Testing Library pour les tests.

Backend : Java 21, Spring Boot 4, Spring Security avec des jetons JWT, PostgreSQL 17 avec Flyway, JUnit 5 et Testcontainers.

GitHub Actions lance les tests à chaque push et met le site en ligne sur GitHub Pages à chaque modification de `main`.

## Organisation du dépôt

```
biuro-szyfrow/
├── backend/          API Spring Boot
│   └── src/main/java/pl/biuroszyfrow/
│       ├── account/  Comptes, connexion et rôles
│       ├── enigma/   Moteur Enigma en Java
│       ├── game/     Chapitres, énigmes et vérification des réponses
│       ├── progress/ Progression et score des joueurs
│       └── security/ Configuration de Spring Security et des jetons
├── frontend/         Site React
│   └── src/
│       ├── enigma/   Moteur Enigma
│       └── machine/  Machine en SVG et bac à sable
├── test-vectors/     Messages de référence communs aux deux moteurs
└── docker-compose.yml
```

## Prérequis

- **Node.js** 22 ou plus récent, pour le frontend.
- **Java 21**, pour le backend.
- **Docker**, pour la base PostgreSQL et les tests du backend.

## Lancer le projet

1. Récupérer le dépôt :

   ```bash
   git clone https://github.com/tatianablsc/Biuro-szyfrow.git
   cd Biuro-szyfrow
   ```

2. Lancer le frontend, puis ouvrir http://localhost:5173 :

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Pour le backend, copier `.env.example` en `.env`, démarrer la base, puis l'API (http://localhost:8080/actuator/health) :

   ```bash
   docker compose up -d
   cd backend
   ./mvnw spring-boot:run
   ```

## Tests

```bash
cd frontend
npm test
```

```bash
cd backend
./mvnw verify
```

Les tests du backend démarrent une vraie base PostgreSQL avec Testcontainers : Docker doit être lancé. En production, la variable `JWT_SECRET` doit contenir une clé secrète d'au moins 32 caractères : la valeur par défaut ne sert qu'en développement. GitHub Actions lance les deux suites de tests à chaque push.
