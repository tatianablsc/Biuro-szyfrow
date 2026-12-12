# Biuro Szyfrów - En construction

Un jeu web pour revivre le cassage d'Enigma par trois mathématiciens polonais, Marian Rejewski, Jerzy Różycki et Henryk Zygalski. Ils ont cassé la machine allemande dès décembre 1932, au Biuro Szyfrów, le bureau du chiffre polonais à Varsovie, puis ont transmis leurs méthodes aux Britanniques et aux Français en juillet 1939.

Projet personnel, Bachelor informatique, ECE.

Le jeu est en ligne : https://tatianablsc.github.io/Biuro-szyfrow/

<p align="center">
  <img src="docs/captures/menu.jpg" width="720" alt="Le menu principal" />
</p>

## Le principe

Enigma est une machine à chiffrer : on tape une lettre, une autre lettre s'allume. Les rotors tournent à chaque frappe, donc la même lettre tapée deux fois ne donne presque jamais le même résultat. Pour lire un message, il faut connaître le réglage exact de la machine.

Le jeu propose deux modes :

| Mode | Ce qu'on y fait |
|---|---|
| **Histoire** | Cinq chapitres qui suivent la chronologie réelle, de 1930 à 1939. Dans chaque chapitre, on refait un des raisonnements des cryptologues polonais à travers des mini-jeux. |
| **Bac à sable** | Une machine Enigma complète, pour chiffrer et déchiffrer ses propres messages. |

## Le mode histoire

Chaque chapitre s'ouvre sur un écran noir avec son numéro, puis un document d'archive raconte le contexte. Rejewski, Różycki, Zygalski et leurs chefs interviennent dans une barre de dialogue en haut de l'écran, avec un portrait dessiné et un petit bruit de voix. Les dialogues sont imaginés, mais les personnes et les faits qu'ils racontent sont réels.

<p align="center">
  <img src="docs/captures/chapitres.jpg" width="49%" alt="Le choix des chapitres" />
  <img src="docs/captures/dialogue.jpg" width="49%" alt="Un dialogue avec Marian Rejewski" />
</p>

Chaque énigme est un petit jeu différent. En cas de blocage, on peut demander jusqu'à trois indices : chaque indice s'affiche dans la barre de dialogue, au nom d'un des cryptologues, puis reste noté dans un carnet d'indices sous la consigne.

| Chapitre | Période | Les énigmes |
|---|---|---|
| **1. La machine** | 1930 | Régler la machine d'après une feuille de clés, prévoir comment les rotors avancent, placer un mot probable sous un message chiffré |
| **2. La faille** | 1932 | Repérer que la clé de chaque message est chiffrée deux fois, en tirer des cycles de lettres, et voir que les câbles ne changent pas leur longueur |
| **3. Le catalogue** | Milieu des années 1930 | Utiliser le cyclomètre, remplir le catalogue des 105 456 réglages possibles, et retrouver celui du jour |
| **4. Les nouvelles méthodes** | 1938 | Repérer les « femelles », superposer les feuilles perforées de Zygalski, lancer une bomba |
| **5. La transmission** | Juillet 1939 | La réunion de Pyry, où les Polonais donnent leurs résultats aux Britanniques et aux Français (à venir) |

<p align="center">
  <img src="docs/captures/cycles.jpg" width="49%" alt="Le mini-jeu des cycles" />
  <img src="docs/captures/zygalski.jpg" width="49%" alt="Les feuilles de Zygalski" />
</p>

Les chapitres 1 à 4 sont jouables. La progression est gardée dans le navigateur.

## Le bac à sable

<p align="center">
  <img src="docs/captures/machine.jpg" width="720" alt="La machine Enigma du bac à sable" />
</p>

| Partie | Ce qu'on peut faire |
|---|---|
| **Rotors** | Choisir trois rotors parmi les cinq, les tourner et régler leurs anneaux |
| **Réflecteur** | Choisir le réflecteur A, B ou C |
| **Clavier et lampes** | Taper au clavier ou cliquer sur les touches, et voir quelle lampe s'allume |
| **Tableau de connexions** | Brancher jusqu'à 13 câbles qui échangent des lettres deux à deux |
| **Trajet du courant** | Suivre la lettre à chaque étape, jusqu'au réflecteur et retour |
| **Message** | Lire les lettres tapées et obtenues, par groupes de cinq |

Le réglage d'exemple du manuel allemand de 1930 est prêt à charger, avec son message à déchiffrer. Des fiches sous la machine expliquent le contexte et précisent ce qui est un fait historique et ce qui est une simplification.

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

## Le backend

Une API Java gère les comptes, les énigmes et le score des joueurs. Elle n'est pas encore en ligne : en attendant, le site utilise une copie intégrée des chapitres. Les routes et les règles de score sont détaillées dans [docs/backend.md](docs/backend.md).

## Avancement

- [x] Phase 0 : mise en place du dépôt, Docker Compose, Flyway, intégration continue
- [x] Phase 1 : moteur Enigma, machine interactive, bac à sable, mise en ligne
- [x] Phase 2 : moteur Java, comptes, API des énigmes, progression
- [x] Phase 3 : menu, dialogues, chapitres 1 et 2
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
│       ├── machine/  Machine en SVG et bac à sable
│       ├── puzzles/  Mini-jeux des chapitres
│       ├── story/    Chapitres, énigmes et dialogues
│       └── screens/  Écrans du jeu
├── docs/             Captures et documentation du backend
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
