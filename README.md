# Konnecteo — Guide interactif de Tsimbazaza

## Présentation

**Konnecteo** est une application web de visite numérique du Parc botanique et zoologique de Tsimbazaza, à Madagascar.

Elle combine :
- Une interface web développée avec React et TypeScript.
- Une maquette interactive du parc réalisée avec Three.js.
- Un système d'administration pour gérer les parcs, zones, animaux, plantes, bâtiments et points d'intérêt.
- Une API REST développée avec Node.js et Express.
- Une base de données MariaDB pour stocker les informations.

## Technologies utilisées

### Frontend
- React 19
- TypeScript
- JavaScript
- Three.js
- Vite
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js
- MariaDB
- MySQL2
- dotenv

## Prérequis

Avant de commencer, installer :

- Node.js `^20.19.0` ou `>=22.12.0`.
- npm `10.8.2` ou supérieur.
- MariaDB.
- Git.

## Installation du projet

### 1. Cloner le dépôt

```bash
git clone -b feature/json-to-mysql https://github.com/AlFa-5/Konnecteo.git
cd Konnecteo
```

### 2. Installer les dépendances du frontend

À la racine du projet :

```bash
npm install
```

### 3. Installer les dépendances du backend

```bash
cd backend
npm install
cd ..
```

## Configuration de la base de données

### 1. Créer la base de données

Ouvrir MariaDB :

```bash
sudo mariadb
```

Créer la base et l'utilisateur :

```sql
CREATE DATABASE konnecteo_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

CREATE USER 'konnecteo_user'@'localhost'
IDENTIFIED BY 'your_password';

GRANT ALL PRIVILEGES ON konnecteo_db.*
TO 'konnecteo_user'@'localhost';

FLUSH PRIVILEGES;
EXIT;
```

Remplacer `your_password` par un mot de passe personnel.

### 2. Importer la base de données

Depuis la racine du projet :

```bash
mysql -u konnecteo_user -p konnecteo_db < backend/database/konnecteo_db.sql
```

Saisir le mot de passe défini précédemment.

Le fichier SQL contient la structure des tables ainsi que les données initiales du projet.

### 3. Configurer les variables d'environnement

Créer le fichier `.env` à partir du modèle :

```bash
cp backend/.env.example backend/.env
```

Modifier ensuite le fichier :

```bash
nano backend/.env
```

Configurer les paramètres MariaDB :

```env
DB_HOST=localhost
DB_USER=konnecteo_user
DB_PASSWORD=your_password
DB_NAME=konnecteo_db
DB_PORT=3306

PORT=5000
```

Remplacer `your_password` par le mot de passe de l'utilisateur MariaDB.

**Important :** le fichier `.env` contient des informations confidentielles. Il ne doit jamais être envoyé sur GitHub.

## Démarrage de l'application

Le frontend et le backend doivent fonctionner simultanément dans deux terminaux.

### 1. Démarrer le backend

Dans un premier terminal :

```bash
cd Konnecteo/backend
npm start
```

L'API est accessible à l'adresse :

```text
http://localhost:5000/api
```

### 2. Démarrer le frontend

Dans un deuxième terminal, depuis la racine du projet :

```bash
npm run dev
```

Ouvrir ensuite :

```text
http://localhost:5173
```

## Interface d'administration

L'interface d'administration permet de gérer les informations stockées dans MariaDB.

Accès :

```text
http://localhost:5173/admin
```

Fonctionnalités disponibles :

- Tableau de bord.
- Gestion des parcs.
- Gestion des zones.
- Gestion des animaux.
- Gestion des plantes.
- Gestion des bâtiments.
- Gestion des points d'intérêt.

Les modifications effectuées depuis l'interface d'administration sont transmises au backend via l'API REST.

## Routes de l'application

| Route | Description |
|---|---|
| `/` | Page d'accueil |
| `/visite` | Présentation du guide |
| `/carte` | Maquette interactive 3D |
| `/scanner` | Lecture des QR codes |
| `/admin` | Tableau de bord administratif |
| `/admin/parcs` | Gestion des parcs |
| `/admin/zones` | Gestion des zones |
| `/admin/animaux` | Gestion des animaux |
| `/admin/plantes` | Gestion des plantes |
| `/admin/batiments` | Gestion des bâtiments |
| `/admin/points-interet` | Gestion des points d'intérêt |
| `/park.html` | Expérience 3D autonome |

Le scanner nécessite l'autorisation d'accès à la caméra et une origine sécurisée (HTTPS ou localhost).

## Architecture du projet

```text
Konnecteo/
│
├── backend/
│   ├── database/
│   │   └── konnecteo_db.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── public/
│   ├── data/
│   └── images/
│
├── src/
│   ├── components/
│   │   └── admin/
│   ├── pages/
│   │   └── admin/
│   ├── scene/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx
│
├── park.html
├── package.json
└── README.md
```

## Expérience 3D

La maquette interactive permet notamment :

- De naviguer dans le parc en trois dimensions.
- De sélectionner des lieux, des arbres et des animaux.
- De consulter des fiches descriptives.
- De rechercher des espèces par leur nom commun ou scientifique.
- De modifier le cadrage de la caméra.
- D'utiliser le plein écran.

La maquette est une interprétation architecturale et visuelle de la carte de référence. Elle ne constitue pas un relevé topographique officiel.

Les contenus sur la faune et la flore sont pédagogiques et illustratifs. Ils ne garantissent pas l'inventaire actuel du parc.

## Compilation de production

Pour compiler le frontend :

```bash
npm run build
```

Pour prévisualiser la version compilée :

```bash
npm run preview
```

Le dossier `dist/` contient la version optimisée du frontend.

## Collaboration

Branche de développement principale du travail présenté ici :

```text
feature/json-to-mysql
```

Pour récupérer les dernières modifications :

```bash
git pull origin feature/json-to-mysql
```

Chaque membre doit disposer de sa propre installation de MariaDB et configurer son propre fichier `backend/.env`.

## Dépôt GitHub

[Konnecteo — GitHub](https://github.com/AlFa-5/Konnecteo)