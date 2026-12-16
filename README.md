# SmartStage

Application de gestion des offres de stage (React + NestJS + Prisma + MySQL).

**Étudiant(e) :**  TOUGHZA Zahira



## Architecture

React → Controller NestJS → Service NestJS → Prisma → MySQL, avec réponse JSON vers React. Le frontend et le backend sont deux projets indépendants.

## Technologies

React 19, Vite, Tailwind CSS v4 | NestJS 11, Prisma 6 | MySQL (XAMPP) | Node.js 22 LTS, pnpm 10


## Fonctionnalités
Liste des offres, recherche par titre, filtre par ville, réinitialisation, compteur de résultats
Détails d'une offre
Ajout, modification et suppression (avec confirmation)
Gestion du chargement et des erreurs, interface responsive

## Prérequis

- Node.js 22 LTS
- pnpm 10 (`npm install -g pnpm@10`)
- XAMPP (Apache + MySQL) et phpMyAdmin

## Installation

### 1. Base de données vide
Démarrer MySQL dans XAMPP, ouvrir phpMyAdmin et créer une base vide `smartstage`
(`utf8mb4_general_ci`). Ne créer aucune table.

### 2. Backend
```bash
cd backend
pnpm install
cp .env.example .env
pnpm prisma generate
pnpm prisma db push
pnpm start:dev
```
API sur http://localhost:3000. (Windows PowerShell : `copy .env.example .env`.)

`prisma db push` synchronise le modèle `schema.prisma` avec MySQL (crée la table `stages`).

### 3. Données initiales
Dans phpMyAdmin, base `smartstage`, onglet SQL : exécuter `backend/docs/seed.sql`.

### 4. Frontend
```bash
cd frontend
pnpm install
pnpm dev
```
Interface sur http://localhost:5173.

## API REST

| Méthode | Route | Fonctionnalité |
|---|---|---|
| GET | /stages | Liste des offres |
| GET | /stages/:id | Détails |
| GET | /stages/ville/:ville | Filtrage par ville |
| POST | /stages | Ajout |
| PATCH | /stages/:id | Modification |
| DELETE | /stages/:id | Suppression |

## Captures

![Liste](docs/captures/liste.png)
![Détails](docs/captures/details.png)
![Formulaire](docs/captures/formulaires.png)
![phpMyAdmin](docs/captures/phpmyadmin.png)
![Postman](docs/captures)
![Architecture](docs/captures/Architecture.jpeg)