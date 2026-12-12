# Tsimbazaza 3D

Une expérience web interactive qui transforme la carte illustrée fournie en une maquette de parc construite en géométrie Three.js. L’implantation reprend la composition générale de l’illustration — entrée au sud, musée central, lac au nord, lémuriens au nord-ouest, jardin botanique au nord-est, oiseaux au sud-ouest, reptiles à l’est et centre d’information au sud-est — sans prétendre à un relevé topographique.

## Installation et lancement

Prérequis : Node.js 18.20.6 ou ultérieur compatible avec Vite 5, et npm 10.8.2 ou ultérieur. Le projet déclare ses dépendances locales; Bootstrap, Three.js et Vite sont installés depuis npm, et aucun service externe n’est requis pour afficher le parc après installation.

```bash
npm install
npm run dev
```

Pour produire la version optimisée :

```bash
npm run build
```

Le dossier `dist/` contient le site statique. Pour le servir localement, on peut utiliser le script `npm run preview` ou un serveur statique local. Après installation des dépendances, la compilation et l’affichage de la scène ne nécessitent aucun appel réseau tiers.

## Utilisation

Faites glisser la scène pour orbiter autour de la maquette; utilisez la molette ou les boutons `+` et `−` pour zoomer. `Vue aérienne` et `Vue d’ensemble` changent le cadrage. Le bandeau inférieur permet d’accéder aux lieux principaux. Cliquer sur un socle, un arbre ou un animal ouvre sa fiche; le bouton « Voir de plus près » centre la caméra. La recherche accepte les noms communs et scientifiques. « Carte du parc » ouvre la carte d’origine. Le bouton de coin supérieur droit demande le plein écran.

## Architecture

- `index.html` contient la structure d’interface et les points de montage.
- `src/main.js` charge les fichiers JSON, construit la recherche, la navigation et les fiches descriptives.
- `src/scene/World.js` configure le rendu Three.js, l’éclairage, OrbitControls, la caméra, les transitions et la sélection par Raycaster.
- `src/scene/park.js` assemble les quartiers, allées, bâtiments, habitats, arbres, mobilier et éléments paysagers.
- `src/scene/geometry.js` regroupe les fonctions procédurales de création des arbres, fleurs, rochers, chemins, bancs, panneaux, eau, animaux et autres éléments.
- `src/style.css` définit le style responsive et l’interface.
- `public/data/` contient les JSON consommés dynamiquement pour les zones, bâtiments, plantes et animaux.
- `public/images/carte-reference.png` conserve l’image de référence, consultable depuis l’application.
- `public/manus-routes.json` déclare la route de l’application pour la prévisualisation.

Les positions sont exprimées dans un plan local : `x` positif vers l’est et `z` négatif vers le nord. Les fiches de faune/flore sont des contenus pédagogiques d’illustration et ne garantissent pas l’inventaire actuel du parc. Ajuster les positions, descriptions ou collections consiste à modifier les JSON et fonctions de composition correspondantes.

## Choix techniques et limites connues

Le front-end utilise HTML5, CSS3, JavaScript vanilla, Three.js, OrbitControls et Bootstrap 5 local. Il n’y a ni framework d’interface, ni backend, ni base de données, ni API externe. Les éléments répétitifs de clôture et les massifs de fleurs sont regroupés avec `THREE.InstancedMesh`; les matériaux et textures de panneaux sont créés localement. Le rendu limite la résolution du pixel ratio et les ombres à une source principale.

La maquette est une interprétation architecturale et visuelle inspirée de la carte fournie. Elle ne représente ni des mesures géographiques officielles, ni une localisation précise des espèces ou services réels.

Vite 5.4.21 est conservé pour respecter la contrainte du prompt. L’audit ciblant uniquement les dépendances de production (`npm audit --omit=dev`) ne relève aucune vulnérabilité. L’audit complet signale encore des avis concernant Vite/esbuild dans les dépendances de développement; npm propose de les corriger en passant à Vite 8, ce qui modifierait le choix technologique demandé.
