# Le backend

Ce document détaille l'API Spring Boot : les comptes, les chapitres et énigmes, et la progression des joueurs. Le backend n'est pas encore en ligne : le site public fonctionne pour l'instant sans lui.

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
