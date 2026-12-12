# Biuro Szyfrów

Jeu web sur le cassage d'Enigma par les mathématiciens polonais : on prend en main la machine, puis on refait pas à pas le raisonnement de Marian Rejewski, Jerzy Różycki et Henryk Zygalski, qui ont cassé Enigma dès décembre 1932 au Biuro Szyfrów, le bureau du chiffre polonais.

Projet personnel, Bachelor informatique, ECE.

## La machine

La machine Enigma est dessinée en SVG et réagit à chaque frappe.

| Partie | Ce qu'on peut faire |
|---|---|
| **Rotors** | Les tourner avec les flèches. Ils avancent à chaque frappe, avec le double pas du rotor du milieu. |
| **Clavier et lampes** | Taper sur le clavier de l'ordinateur ou cliquer sur les touches. La lampe reste allumée tant que la touche est enfoncée. |
| **Tableau de connexions** | Brancher un câble en cliquant sur deux prises, le débrancher en cliquant sur l'une d'elles. |
| **Trajet du courant** | Voir la lettre à chaque étape : tableau, trois rotors, réflecteur, puis le retour jusqu'à la lampe. |

## Le moteur Enigma

Le moteur est écrit en TypeScript, sans dépendance, dans `frontend/src/enigma`. Il reprend les câblages historiques des rotors I à V et des réflecteurs A, B et C.

Pour vérifier qu'il est juste, les tests chiffrent des messages dont on connaît le résultat. Ils sont rangés dans `test-vectors/enigma-reference-messages.json`, pour que le futur moteur Java soit testé avec exactement les mêmes messages :

| Message | Réglage |
|---|---|
| `AAAAA` donne `BDZGO` | Rotors I-II-III, réflecteur B, tout sur A |
| Exemple du manuel de 1930 | Rotors II-I-III, réflecteur A, anneaux 24-13-22, 6 câbles, départ ABL |
| Message de l'opération Barbarossa (1941) | Rotors II-IV-V, réflecteur B, anneaux 02-21-12, 10 câbles, départ BLA |

D'autres tests vérifient le double pas (ADU, ADV, AEW, BFX), le tour complet des rotors en 16 900 frappes, et qu'une lettre n'est jamais chiffrée en elle-même.

## Ce qui est prévu

Le jeu suivra la chronologie réelle en cinq chapitres :

| Chapitre | Période | Ce que fait le joueur |
|---|---|---|
| 1. La machine | 1930 | Comprendre la machine en l'utilisant |
| 2. La faille | 1932 | Repérer la clé de message répétée et en déduire les cycles de Rejewski |
| 3. Le catalogue | Milieu des années 1930 | Comparer les cycles au catalogue du cyclomètre |
| 4. Les nouvelles méthodes | 1938 | Superposer les feuilles de Zygalski, piloter une bomba simplifiée |
| 5. La transmission | Juillet 1939 | La réunion de Pyry avec les Britanniques et les Français |

Avec aussi des comptes, la progression sauvegardée, un défi du jour avec classement, et un mode course à deux joueurs en temps réel.

Avancement :

- [x] Phase 0 : mise en place du dépôt, Docker Compose, Flyway, intégration continue
- [ ] Phase 1 : moteur Enigma, machine interactive, bac à sable, mise en ligne
- [ ] Phase 2 : moteur Java, comptes, API des énigmes
- [ ] Phase 3 : chapitres 1 et 2
- [ ] Phase 4 : chapitres 3 à 5
- [ ] Phase 5 : défi du jour, mode course, profil
- [ ] Phase 6 : finitions, tests de bout en bout, version anglaise

## Technologies

Frontend : React, TypeScript, Vite, Tailwind CSS, SVG et Motion pour les animations, Vitest et Testing Library pour les tests.

Backend : Java 21, Spring Boot 4, PostgreSQL 17 avec Flyway, JUnit 5 et Testcontainers.

Intégration continue avec GitHub Actions.

## Organisation du dépôt

```
biuro-szyfrow/
├── backend/          API Spring Boot
├── frontend/         Site React
│   └── src/
│       ├── enigma/   Moteur Enigma
│       └── machine/  Machine en SVG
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
   git clone https://github.com/tatianablsc/biuro-szyfrow.git
   cd biuro-szyfrow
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

Les tests du backend démarrent une vraie base PostgreSQL avec Testcontainers : Docker doit être lancé. GitHub Actions lance les deux suites de tests à chaque push.
