# Konnecteo — guide de Tsimbazaza

Application web de visite du parc de Tsimbazaza. L’interface React gère l’accueil, la présentation, la navigation et le scanner QR. La page Carte intègre la maquette interactive Three.js existante.

## Démarrer

Prérequis : Node.js `^20.19.0` ou `>=22.12.0`, et npm `10.8.2` ou plus récent.

```bash
npm install
npm run dev
```

Pour générer le site statique :

```bash
npm run build
npm run preview
```

## Parcours

- `/` : accueil, accès à la carte et au scanner QR.
- `/visite` : présentation du guide.
- `/carte` : maquette 3D intégrée. Le lien « Ouvrir en plein écran » ouvre aussi `/park.html` directement.
- `/scanner` : lecture d’un QR code. L’accès caméra nécessite l’autorisation du navigateur et une origine sécurisée (HTTPS ou localhost).

## Organisation

- `src/pages/` contient les pages React.
- `src/main.tsx` monte l’application React et le routeur.
- `park.html` et `src/main.js` portent l’expérience 3D autonome, chargée dans la page Carte.
- `src/scene/` contient le monde Three.js et la géométrie de la maquette.
- `public/data/` contient les données descriptives des zones, bâtiments, plantes et animaux.
- `public/images/carte-reference.png` est la carte de référence.

La maquette et ses contenus sont illustratifs ; ils ne constituent pas un plan topographique ni un inventaire officiel. L’application n’a pas de backend. Le scanner accepte uniquement des URL du même domaine.
