# Portfolio — Nicolas Vannuffel

Site personnel réalisé pour le cours _Technologies web_ (ECAM) : présentation, CV, blog et liste de tâches.

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions) + **TypeScript**
- **Tailwind CSS 4** (mobile-first, mode sombre)
- **PostgreSQL** + **Drizzle ORM** (migrations SQL dans `drizzle/`)
- **Docker** (image multi-stage, `docker-compose.yml`) + **GitHub Actions** (image publiée sur `ghcr.io`)

## Fonctionnalités

| Page                  | Rôle                                                      |
| --------------------- | --------------------------------------------------------- |
| `/`                   | présentation + 3 derniers articles                        |
| `/cv`                 | CV                                                        |
| `/blog`               | liste des articles                                        |
| `/blog/new`           | créer un article (connecté)                               |
| `/blog/[id]`          | lire un article ; modifier / supprimer (connecté)         |
| `/blog/[id]/edit`     | modifier un article (connecté)                            |
| `/todo`               | tâches : ajouter, cocher, supprimer                       |
| `/login`, `/register` | connexion / inscription (mot de passe haché avec bcrypt)  |
| `/api/health`         | test de santé de l'app et de la base (utilisé par Docker) |

## Lancer le projet avec Docker

```powershell
Copy-Item .env.example .env   # puis remplacer les change_me
docker compose up --build
```

→ http://localhost:3000. Les tables sont créées automatiquement au démarrage (migrations du dossier `drizzle/`).

Arrêter : `docker compose down` (ajouter `-v` pour vider la base).

## Développer en local

```powershell
npm install
docker compose up -d db   # seulement la base
npx drizzle-kit push      # crée les tables
npm run dev
```

Après une modification de `db/schema.ts` : supprimer le dossier `drizzle/` puis `npm run db:generate` (migrations utilisées par Docker).

Avant de pousser :

```powershell
npm run format
npm run lint
npm run typecheck
```

## Structure

```
app/            pages (App Router)
app/components/ composants réutilisables (Navbar, Footer, Button, Field, ArticleForm, ...)
app/lib/        fonctions serveur : blog.ts, tasks.ts, auth.ts
db/             connexion (index.ts) et tables (schema.ts)
drizzle/        migrations SQL générées
scripts/        migrate.mjs : applique les migrations au démarrage du conteneur
deploy/         guide et scripts de déploiement sur une VM
```

## CI/CD

À chaque push sur `master`, `.github/workflows/01-ci-build.yml` vérifie le lint et le typage, construit l'image Docker et la publie sur `ghcr.io/nico-vnfl/my-portfolio` (tags `latest` et `sha-…`).

Déploiement manuel sur une VM (phase 1), avec `docker-compose.prod.yml` et un `.env` contenant aussi `IMAGE_NAME=ghcr.io/nico-vnfl/my-portfolio` :

```bash
docker compose -f docker-compose.prod.yml pull app
docker compose -f docker-compose.prod.yml up -d
curl http://127.0.0.1:3000/api/health
```

Voir `deploy/VM_SETUP.md` pour la préparation de la VM.
