
# Konnecteo — Guide interactif de Tsimbazaza

Konnecteo est une application web de visite du parc de Tsimbazaza. Elle combine une interface React permettant l'accueil, la présentation du guide, la navigation et le scan de QR codes avec une maquette interactive du parc réalisée avec Three.js.

La maquette reprend la composition générale de la carte illustrée : entrée au sud, musée central, lac au nord, lémuriens au nord-ouest, jardin botanique au nord-est, oiseaux au sud-ouest, reptiles à l'est et centre d'information au sud-est. Elle ne constitue pas un relevé topographique officiel.

## Installation et lancement

### Prérequis

- Node.js `^20.19.0` ou `>=22.12.0`.
- npm `10.8.2` ou supérieur.

### Installation

```bash
npm install
```

### Démarrage en développement

```bash
npm run dev
```

### Compilation de production

```bash
npm run build
```

### Prévisualisation

```bash
npm run preview
```

Le dossier `dist/` contient la version optimisée du site.

## Parcours de l'application

- `/` : accueil et accès aux principales fonctionnalités.
- `/visite` : présentation du guide.
- `/carte` : maquette interactive 3D intégrée.
- `/scanner` : lecture des QR codes.
- `/park.html` : accès direct à l'expérience 3D autonome.

Le scanner nécessite l'autorisation d'accès à la caméra et une origine sécurisée (HTTPS ou localhost).

## Utilisation de la maquette 3D

- Faire glisser la scène pour orbiter autour du parc.
- Utiliser la molette ou les boutons `+` et `−` pour zoomer.
- Utiliser `Vue aérienne` et `Vue d'ensemble` pour modifier le cadrage.
- Sélectionner un lieu, un arbre ou un animal pour consulter sa fiche.
- Utiliser `Voir de plus près` pour centrer la caméra.
- Rechercher des espèces par leur nom commun ou scientifique.
- Utiliser `Carte du parc` pour consulter la carte d'origine.
- Activer le plein écran pour profiter de la maquette.

## Architecture du projet

### Application React

- `src/App.tsx` : structure principale et configuration des routes.
- `src/main.tsx` : point d'entrée de l'application React.
- `src/pages/` : pages d'accueil, visite, carte et scanner.

### Expérience 3D

- `park.html` : page autonome de la maquette 3D.
- `src/main.js` : initialisation de l'expérience 3D, recherche et navigation.
- `src/scene/World.js` : rendu Three.js, éclairage, caméra, OrbitControls et sélection par Raycaster.
- `src/scene/park.js` : construction des quartiers, allées, bâtiments, habitats et éléments paysagers.
- `src/scene/geometry.js` : fonctions procédurales de création des arbres, fleurs, rochers, chemins, bancs, panneaux et animaux.
- `src/style.css` : styles de l'expérience 3D.

### Données et ressources

- `public/data/` : données descriptives des zones, bâtiments, plantes et animaux.
- `public/images/carte-reference.png` : carte de référence du parc.
- `public/manus-routes.json` : configuration des routes pour la prévisualisation.

## Choix techniques et limites

Le projet utilise React, TypeScript, JavaScript, HTML5, CSS3, Three.js, Bootstrap et Vite.

La maquette 3D est une interprétation architecturale et visuelle de la carte fournie. Elle ne représente ni des mesures géographiques officielles ni une localisation précise des espèces et services réels.

Les contenus sur la faune et la flore sont pédagogiques et illustratifs. Ils ne garantissent pas l'inventaire actuel du parc.

Les positions sont exprimées dans un plan local : `x` positif vers l'est et `z` négatif vers le nord.

L'application ne dispose pas actuellement de backend ni de base de données. Le fonctionnement de la maquette après installation ne nécessite aucun service externe.
