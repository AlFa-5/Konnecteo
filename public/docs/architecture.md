# Architecture technique

Le projet est un site statique : Vite assemble le code et les dépendances installées localement. `npm run build` écrit l’application et les fichiers publics dans `dist/`. Aucune donnée du parc ne passe par un serveur applicatif.

`src/main.js` récupère les quatre documents JSON et les indexe par identifiant. À partir de ces enregistrements, il relie les interactions Three.js aux fiches, construit la recherche insensible aux accents, gère le panneau latéral, la liste des destinations, la carte de référence et le plein écran. Le HTML n’héberge que la structure stable de l’interface; les fiches sont remplies avec les valeurs JSON.

`src/scene/World.js` possède le renderer, la caméra perspective, les OrbitControls et le Raycaster. Chaque objet principal porte des métadonnées (`entityId`, `entityType`, et une clé de donnée pour les arbres et animaux). Le Raycaster remonte les parents du maillage atteint jusqu’à l’entité qui porte ces métadonnées. Le cercle doré matérialise la sélection. Les changements de point de vue utilisent une interpolation, tandis que les commandes de navigation gardent OrbitControls actif.

`src/scene/park.js` décrit les coordonnées et l’assemblage des zones. Le repère est centré sur le musée : `x` positif correspond à l’est et `z` négatif au nord. `src/scene/geometry.js` fournit les géométries et fonctions réutilisables. La clôture et les pétales de fleurs répétés utilisent `THREE.InstancedMesh`; la plupart des maillages partagent leurs matériaux. Le nombre et l’emplacement des plantations sont déterministes pour retrouver le même plan à chaque chargement.

Les informations éditables sont dans `public/data/zones.json`, `buildings.json`, `plants.json` et `animals.json`. Les images locales se trouvent dans `public/images/`. Les descriptions de faune et flore sont des annotations illustratives et doivent être validées avant de présenter l’application comme un inventaire officiel.
