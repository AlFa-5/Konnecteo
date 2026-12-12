import * as THREE from 'three';
import {
  COLORS, MAT, meshBox, cylinderBetween, makeLabelSprite, createTree, createBush,
  createFlower, createRock, createBench, createLamp, createPath, createOval,
  createTextSign, makeZoneGroup, makeWater, createLemur, createTortoise, createFlowerBed
} from './geometry.js';

const seeded = (seed = 9137) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

export function buildPark(scene, zoneRecords) {
  const entities = new Map();
  const focusPoints = new Map();
  const waterRings = [];
  const random = seeded();
  const register = (object, focusY = 1.5) => {
    if (object.userData?.entityId) {
      entities.set(object.userData.entityId, object);
      const p = new THREE.Vector3();
      object.getWorldPosition(p);
      focusPoints.set(object.userData.entityId, new THREE.Vector3(p.x, focusY, p.z));
    }
    return object;
  };

  // Un sol unique, une bordure végétale et un fond forestier donnent une lecture de maquette.
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(116, 92), MAT.grass);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.03;
  ground.receiveShadow = true;
  scene.add(ground);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(118, 0.8, 94), new THREE.MeshStandardMaterial({ color: 0x736a50, roughness: 1 }));
  plinth.position.set(0, -0.48, 0);
  plinth.receiveShadow = true;
  scene.add(plinth);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(116.5, 0.36, 92.5), new THREE.MeshStandardMaterial({ color: 0x557455, roughness: 0.94 }));
  rim.position.set(0, -0.06, 0);
  scene.add(rim);

  // Îlots de gazon décoratifs sous les massifs et sous les places.
  createOval(scene, -39, -31, 10, 5.2, 0xaaba8d, 0.08);
  createOval(scene, 40, -34, 9, 4, 0x9eaf83, 0.08);
  createOval(scene, 40, 28, 10, 7, 0xaeba90, 0.08);
  createOval(scene, -39, 29, 10, 6.8, 0x9eaf83, 0.08);
  createOval(scene, 0, 30, 9, 6, 0xcdb891, 0.095);

  // Zones implantées suivant la composition générale de la carte fournie.
  const zoneColors = {
    'zone-lemuriens': 0x879f70, 'zone-lac': 0xa5b78e, 'zone-botanique': 0x9caf7b,
    'zone-oiseaux': 0x9aa87d, 'zone-reptiles': 0xc1ad82, 'zone-entree': 0xc7b390
  };
  for (const zone of zoneRecords) register(makeZoneGroup(scene, zone, zoneColors[zone.id] ?? 0x9caf7b), 2.4);

  // Réseau d’allées : une épine dorsale relie l’entrée, le musée et le lac, puis dessert les jardins.
  const mainPath = [
    [0, 42], [0, 35], [-5, 30], [-5, 23], [0, 17], [-3, 11], [0, 5], [0, -2],
    [2, -9], [0, -14], [-5, -19], [-13, -20], [-18, -14], [-19, -5], [-14, 1],
    [-7, 5], [-4, 11], [4, 15], [11, 13], [16, 7], [14, -1], [8, -7], [7, -15],
    [12, -21], [20, -22], [25, -17], [27, -9], [22, -3], [15, 1], [13, 10],
    [17, 19], [18, 27], [24, 34]
  ];
  createPath(scene, mainPath, 3.35, MAT.path);
  createPath(scene, [[-4, 24], [-12, 26], [-19, 25], [-26, 21], [-31, 17]], 2.45, MAT.path);
  createPath(scene, [[-19, 25], [-24, 16], [-26, 7], [-25, -2], [-29, -11], [-30, -19]], 2.3, MAT.path);
  createPath(scene, [[-12, -18], [-19, -22], [-25, -26], [-30, -25]], 2.15, MAT.path);
  createPath(scene, [[8, -15], [11, -23], [17, -29], [24, -30], [30, -25]], 2.4, MAT.path);
  createPath(scene, [[16, 8], [23, 11], [29, 14], [35, 14]], 2.35, MAT.path);
  createPath(scene, [[18, 27], [28, 28], [34, 25], [36, 20]], 2.35, MAT.path);
  createPath(scene, [[-4, 11], [-10, 13], [-16, 15], [-23, 17]], 2.1, MAT.path);
  createPath(scene, [[-4, 1], [-11, 0], [-17, 3], [-21, 9]], 1.7, MAT.path);
  createPath(scene, [[12, -2], [18, -4], [25, -5], [32, -1]], 1.7, MAT.path);
  createPath(scene, [[0, -13], [2, -20], [1, -27], [2, -32]], 1.55, MAT.path);
  createPath(scene, [[-30, 16], [-34, 22], [-37, 26]], 1.5, MAT.path);

  // Lac central, berges, îlot planté et deux passerelles.
  createOval(scene, 0, -22, 13.8, 8.7, 0xa99d76, 0.23);
  makeWater(scene, 0, -22, 12.7, 7.45);
  const island = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshStandardMaterial({ color: 0xa4b781, roughness: 0.9 }));
  island.rotation.x = -Math.PI / 2;
  island.position.set(0.6, 0.42, -21.8);
  island.scale.set(2.3, 1.45, 1);
  scene.add(island);
  register(createTree('round', 0.44, 'tree-island'), 2.4).position.set(0.6, 0.43, -21.8);
  focusPoints.set('tree-island', new THREE.Vector3(0.6, 2.2, -21.8));
  for (const [x, z, width] of [[-11.4, -22.1, 3.6], [11.2, -22.1, 3.25]]) {
    const bridge = new THREE.Group();
    bridge.position.set(x, 0, z);
    const deck = meshBox(bridge, 0, 0.72, 0, width, 0.24, 2.3, MAT.terracotta);
    deck.rotation.y = 0.08;
    for (const dx of [-width / 2 + 0.12, width / 2 - 0.12]) {
      meshBox(bridge, dx, 1.08, 0, 0.13, 0.62, 2.1, MAT.bark);
      meshBox(bridge, dx, 1.47, 0, 0.14, 0.12, 2.2, MAT.terracotta);
    }
    scene.add(bridge);
  }
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 4, 28), new THREE.MeshBasicMaterial({ color: 0xd5f1e6, transparent: true, opacity: 0.27 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(-4.4 + i * 1.8, 0.38, -21 + (i % 2) * 1.45);
    ring.scale.set(1.4, 0.68, 1);
    scene.add(ring);
    waterRings.push(ring);
  }

  // Pavillons : musée central et centre d’information au sud-est.
  function addMuseum() {
    const g = new THREE.Group();
    g.position.set(0, 0.2, 0);
    g.userData = { entityId: 'building-museum', entityType: 'building', selectionRadius: [9, 7] };
    meshBox(g, 0, 0.24, 0, 17.5, 0.48, 13.6, MAT.pathEdge);
    meshBox(g, 0, 2.75, 0, 15.6, 5.2, 11.7, new THREE.MeshStandardMaterial({ color: 0xe7dece, roughness: 0.82 }));
    meshBox(g, 0, 5.45, 0, 18, 0.55, 14.2, new THREE.MeshStandardMaterial({ color: 0x645c4e, roughness: 0.8 }));
    const frontGlass = new THREE.MeshStandardMaterial({ color: 0x769c9b, metalness: 0.2, roughness: 0.25 });
    for (const x of [-5.3, -3.4, 3.4, 5.3]) {
      meshBox(g, x, 2.85, 5.92, 1.32, 2.25, 0.16, frontGlass);
      meshBox(g, x, 2.85, -5.92, 1.32, 2.25, 0.16, frontGlass);
      meshBox(g, x, 2.85, 6.03, 0.08, 2.38, 0.12, MAT.cream);
    }
    for (const z of [-3.6, 3.6]) {
      meshBox(g, 7.86, 2.8, z, 0.14, 2.2, 1.8, frontGlass);
      meshBox(g, -7.86, 2.8, z, 0.14, 2.2, 1.8, frontGlass);
    }
    meshBox(g, 0, 1.65, 5.98, 2.45, 3.2, 0.22, MAT.terracotta);
    meshBox(g, 0, 1.7, 6.1, 1.72, 2.75, 0.1, frontGlass);
    for (const x of [-2.0, 2.0]) meshBox(g, x, 2.5, 6.22, 0.12, 3.25, 0.18, MAT.cream);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1, 1.7, 4), new THREE.MeshStandardMaterial({ color: 0x817667, roughness: 0.82 }));
    roof.position.set(0, 6.45, 0);
    roof.scale.set(9.2, 1, 7.3);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    g.add(roof);
    meshBox(g, 0, 6.12, 0, 3.2, 0.85, 2.6, MAT.glass);
    createTextSign(g, 'MUSÉE', 0, 5.88, 6.22, 4.8, 1.08);
    scene.add(g);
    register(g, 2.4);
  }

  function addInformationCenter() {
    const g = new THREE.Group();
    g.position.set(21, 0.2, 31);
    g.userData = { entityId: 'building-information', entityType: 'building', selectionRadius: [7, 4] };
    meshBox(g, 0, 0.2, 0, 14.6, 0.4, 8.4, MAT.pathEdge);
    meshBox(g, 0, 2, 0, 13.3, 3.5, 7.2, new THREE.MeshStandardMaterial({ color: 0xe2ccaa, roughness: 0.85 }));
    meshBox(g, 0, 3.85, 0, 13.9, 0.32, 7.7, new THREE.MeshStandardMaterial({ color: 0x6e694e, roughness: 0.85 }));
    const glass = new THREE.MeshStandardMaterial({ color: 0x73999a, metalness: 0.15, roughness: 0.26 });
    for (const x of [-4.8, -2.7, 2.7, 4.8]) {
      meshBox(g, x, 1.9, 3.66, 1.65, 1.85, 0.12, glass);
      meshBox(g, x, 1.9, -3.66, 1.65, 1.85, 0.12, glass);
    }
    meshBox(g, 0, 1.55, 3.72, 1.6, 2.65, 0.17, MAT.terracotta);
    meshBox(g, 0, 1.6, 3.83, 1.08, 2.3, 0.09, glass);
    createTextSign(g, 'INFORMATION', 0, 4.18, 3.98, 6.8, 1.18, '#367b83');
    scene.add(g);
    register(g, 2.1);
  }
  addMuseum();
  addInformationCenter();

  // Serre botanique, charpente transparente et plate-bandes intérieures.
  function addGreenhouse() {
    const g = new THREE.Group();
    g.position.set(31, 0.24, -29);
    g.userData = { entityId: 'building-greenhouse', entityType: 'building', selectionRadius: [5.6, 4.2] };
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.65, 0.26, 32), MAT.pathEdge);
    base.position.y = 0.13;
    base.scale.z = 0.72;
    g.add(base);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(4.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.glass);
    dome.position.y = 0.32;
    dome.scale.z = 0.76;
    dome.castShadow = true;
    g.add(dome);
    const ribMaterial = new THREE.MeshStandardMaterial({ color: 0x587a70, metalness: 0.45, roughness: 0.43 });
    for (let i = 0; i < 9; i++) {
      const angle = (Math.PI * i) / 8;
      const points = [];
      for (let j = 0; j <= 12; j++) {
        const t = (Math.PI * j) / 24;
        points.push(new THREE.Vector3(Math.cos(t) * 4.3 * Math.cos(angle), 0.35 + Math.sin(t) * 4.3, Math.cos(t) * 3.3 * Math.sin(angle)));
      }
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 18, 0.055, 5, false), ribMaterial);
      g.add(tube);
    }
    for (const x of [-2.5, 0, 2.5]) {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.32, 3.3), MAT.pathEdge);
      bed.position.set(x, 0.42, 0);
      g.add(bed);
      for (let j = 0; j < 4; j++) createFlower(g, x + (j % 2) * 0.32 - 0.16, -1.1 + j * 0.6, [0xdb8c72, 0xd9c47d, 0xa686b7, 0x88a36d][j], 0.62);
    }
    scene.add(g);
    register(g, 2.1);
  }
  addGreenhouse();

  // Grande volière en dôme avec nervures métalliques et silhouettes d’oiseaux.
  function addAviary() {
    const g = new THREE.Group();
    g.position.set(-31, 0.23, 18);
    g.userData = { entityId: 'zone-oiseaux', entityType: 'zone', selectionRadius: [10, 8] };
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.18, 32), new THREE.MeshStandardMaterial({ color: 0xb7ae8a, roughness: 0.93 }));
    base.position.y = 0.11;
    base.scale.set(10.2, 1, 7.5);
    g.add(base);
    const wire = new THREE.MeshStandardMaterial({ color: 0x566e65, metalness: 0.52, roughness: 0.4, wireframe: true, transparent: true, opacity: 0.72 });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), wire);
    shell.position.y = 0.16;
    shell.scale.set(9.6, 7.5, 7.0);
    g.add(shell);
    for (let i = -3; i <= 3; i++) {
      const z = i * 0.85;
      const pts = [];
      for (let j = 0; j <= 14; j++) {
        const t = (Math.PI * j) / 14;
        pts.push(new THREE.Vector3(Math.cos(t) * 9.45, 0.18 + Math.sin(t) * 7.25, z * Math.sin(t * 0.5)));
      }
      const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.055, 5, false), MAT.metal);
      g.add(rib);
    }
    for (let i = 0; i < 5; i++) {
      const perch = meshBox(g, -5 + i * 2.5, 1.6 + (i % 2) * 0.45, (i % 2 ? -1 : 1), 0.1, 0.11, 3.1, MAT.bark);
      perch.rotation.z = i % 2 ? 0.035 : -0.035;
    }
    const birdColors = [0xd95b43, 0x397f91, 0xd7ad51, 0x76569a];
    for (let i = 0; i < 6; i++) {
      const bird = new THREE.Group();
      bird.position.set(-5 + (i % 3) * 4.4, 2.4 + (i % 2) * 1.0, -2.2 + Math.floor(i / 3) * 3.1);
      bird.userData = { entityId: `animal-oiseau-${i + 1}`, entityType: 'animal', animalKey: 'animal-oiseau' };
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 6), new THREE.MeshStandardMaterial({ color: birdColors[i % birdColors.length], roughness: 0.62 }));
      body.scale.set(1.05, 0.85, 1.3);
      bird.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), body.material);
      head.position.set(0, 0.24, 0.38);
      bird.add(head);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 5), MAT.brass);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.22, 0.69);
      bird.add(beak);
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.25, 7, 5), MAT.bark);
      wing.scale.set(1.3, 0.35, 0.6);
      wing.position.set(0.23, 0.02, 0.02);
      bird.add(wing);
      g.add(bird);
      register(bird, 2.4);
    }
    scene.add(g);
    register(g, 2.2);
  }
  addAviary();

  // Enclos des lémuriens : arbres, troncs couchés, plateformes et animaux stylisés.
  for (const [i, [x, z, s]] of [[-37, -22, 0.9], [-30, -27, 0.8], [-25, -20, 0.76]].entries()) {
    const tree = createTree(i === 1 ? 'baobab' : 'round', s, `tree-lemur-${i + 1}`);
    tree.position.set(x, 0.16, z);
    scene.add(tree);
    register(tree, 2.2);
  }
  for (const [x, z] of [[-35, -24], [-28, -24], [-33, -18]]) {
    meshBox(scene, x, 1.1, z, 3.4, 0.26, 1.0, MAT.bark);
    for (const dx of [-1.2, 1.2]) cylinderBetween(scene, [x + dx, 0.2, z], [x + dx * 0.7, 1, z], 0.13, MAT.bark, 6);
  }
  for (let i = 0; i < 4; i++) {
    const lemur = createLemur(scene, -34 + (i % 2) * 5.8, -19 + Math.floor(i / 2) * 3.8, 0.68 + (i % 2) * 0.11, `animal-lemur-${i + 1}`);
    register(lemur, 1.6);
  }

  // Zone rocheuse des reptiles et tortues stylisées.
  for (let i = 0; i < 22; i++) {
    const angle = i * 2.399;
    const r = 2.7 + random() * 6.6;
    const x = 33 + Math.cos(angle) * r;
    const z = 10 + Math.sin(angle) * r * 0.72;
    createRock(scene, x, z, 0.55 + random() * 1.0, [0xa69a7a, 0x918c76, 0xb3a583][i % 3]);
  }
  for (let i = 0; i < 4; i++) {
    const tortoise = createTortoise(scene, 29 + (i % 2) * 6.0, 7 + Math.floor(i / 2) * 5.0, `animal-tortue-${i + 1}`);
    register(tortoise, 0.8);
  }
  for (let i = 0; i < 4; i++) {
    meshBox(scene, 30 + (i % 2) * 5.6, 1.35, 15 + Math.floor(i / 2) * 2.7, 2.8, 0.18, 1.55, MAT.bark);
  }

  // Petits massifs du jardin botanique; l’espacement laisse lisibles les allées.
  for (const [x, z, rx, rz, c] of [
    [24, -22, 2.1, 1.15, 0xd68170], [33, -22, 2.0, 1.1, 0xd7bd70],
    [26, -31, 2.1, 1.0, 0xa87eab], [37, -29, 1.8, 1.05, 0xd57e77],
    [23, -31, 1.4, 0x86a46b], [38, -20, 1.6, 0x83a46e]
  ]) {
    createOval(scene, x, z, rx, rz, 0x718b60, 0.21);
    createFlowerBed(scene, x, z, rx * 0.9, rz * 0.88);
  }
  const planters = [[22, -18], [37, -17], [22, -28], [39, -26]];
  for (const [x, z] of planters) {
    const type = random() > 0.5 ? 'ravinala' : 'jacaranda';
    const tree = createTree(type, 0.72, `tree-botanical-${Math.round(x)}-${Math.round(z)}`);
    tree.position.set(x, 0.15, z);
    scene.add(tree);
    register(tree, 2.2);
  }

  // Placette d’entrée et fontaine en anneaux.
  const fountain = new THREE.Group();
  fountain.position.set(0, 0.15, 34);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.1, 0.7, 36), new THREE.MeshStandardMaterial({ color: 0xcfc39d, roughness: 0.82 }));
  basin.position.y = 0.36;
  fountain.add(basin);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.25, 0.12, 36), new THREE.MeshPhysicalMaterial({ color: 0x64aeb0, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.86 }));
  inner.position.y = 0.72;
  fountain.add(inner);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 1.25, 10), MAT.cream);
  column.position.y = 1.24;
  fountain.add(column);
  const spout = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 7), MAT.brass);
  spout.position.y = 2.05;
  fountain.add(spout);
  for (let i = 0; i < 8; i++) {
    const arc = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.025, 1.15, 5), new THREE.MeshBasicMaterial({ color: 0xc0e6dd, transparent: true, opacity: 0.63 }));
    const angle = i * Math.PI / 4;
    arc.position.set(Math.cos(angle) * 0.68, 1.75, Math.sin(angle) * 0.68);
    arc.rotation.z = Math.cos(angle) * 0.22;
    arc.rotation.x = Math.sin(angle) * 0.22;
    fountain.add(arc);
  }
  scene.add(fountain);

  // Portail au sud, avec enseigne typographique réalisée en texture locale.
  const gate = new THREE.Group();
  gate.position.set(0, 0.16, 41.2);
  meshBox(gate, -5.8, 3.1, 0, 1.4, 6.2, 1.2, MAT.terracotta);
  meshBox(gate, 5.8, 3.1, 0, 1.4, 6.2, 1.2, MAT.terracotta);
  meshBox(gate, 0, 6.05, 0, 13.3, 1.25, 1.5, MAT.bark);
  meshBox(gate, 0, 5.0, 0, 15.5, 0.48, 1.8, MAT.terracotta);
  createTextSign(gate, 'TSIMBAZAZA', 0, 5.97, 0.81, 9.3, 1.3, '#315b43');
  const gateLabel = makeLabelSprite('PARC ZOOLOGIQUE & BOTANIQUE', { width: 8.2, height: 1.25, background: '#315b43' });
  gateLabel.position.set(0, 4.65, 0.85);
  gate.add(gateLabel);
  for (const x of [-4.5, 4.5]) {
    meshBox(gate, x, 1.8, 0, 0.18, 3.2, 1.65, MAT.metal);
    meshBox(gate, x * 0.67, 1.8, 0, 0.18, 3.2, 1.65, MAT.metal);
  }
  scene.add(gate);

  // Parking discret au sud-ouest, avec marquages et petits véhicules.
  const parking = new THREE.Group();
  parking.position.set(-45, 0.12, 31);
  meshBox(parking, 0, 0.06, 0, 13, 0.12, 10, new THREE.MeshStandardMaterial({ color: 0x77796c, roughness: 0.93 }));
  for (let row = 0; row < 2; row++) for (let col = 0; col < 5; col++) {
    const x = -5.1 + col * 2.55;
    const z = -2.8 + row * 5.5;
    const line = meshBox(parking, x, 0.14, z, 0.055, 0.02, 3.7, new THREE.MeshBasicMaterial({ color: 0xe7dfc6 }));
    if ((row === 0 && col === 1) || (row === 1 && col === 3)) {
      const carColor = new THREE.MeshStandardMaterial({ color: col === 1 ? 0xc86f4f : 0x65838d, roughness: 0.5 });
      meshBox(parking, x, 0.55, z, 1.45, 0.68, 2.55, carColor);
      meshBox(parking, x, 0.94, z - 0.08, 1.02, 0.28, 1.25, MAT.glass);
      for (const wx of [-0.56, 0.56]) for (const wz of [-0.75, 0.75]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 8), MAT.metal);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x + wx, 0.28, z + wz);
        parking.add(wheel);
      }
    }
  }
  scene.add(parking);

  // Barrière extérieure : poteaux et lisses répétés en InstancedMesh.
  function addFence() {
    const postPositions = [];
    const railPositions = [];
    const spacing = 3.3;
    for (let x = -55; x <= 55.01; x += spacing) {
      postPositions.push([x, -40.5]);
      if (Math.abs(x) > 7) postPositions.push([x, 40.5]);
    }
    for (let z = -40.5; z <= 40.51; z += spacing) {
      postPositions.push([-55, z], [55, z]);
    }
    const postGeo = new THREE.CylinderGeometry(0.14, 0.17, 2.45, 6);
    const posts = new THREE.InstancedMesh(postGeo, MAT.terracotta, postPositions.length);
    const dummy = new THREE.Object3D();
    postPositions.forEach(([x, z], i) => {
      dummy.position.set(x, 1.05, z);
      dummy.rotation.y = 0;
      dummy.updateMatrix();
      posts.setMatrixAt(i, dummy.matrix);
    });
    posts.castShadow = true;
    scene.add(posts);
    for (let i = 0; i < postPositions.length; i += 2) {
      const [x, z] = postPositions[i];
      const isVerticalSide = Math.abs(x) > 54.5;
      const sx = isVerticalSide ? 0.14 : spacing;
      const sz = isVerticalSide ? spacing : 0.14;
      railPositions.push([x, z, sx, sz, 0.96], [x, z, sx, sz, 1.86]);
    }
    const railGeo = new THREE.BoxGeometry(1, 1, 1);
    const rails = new THREE.InstancedMesh(railGeo, MAT.bark, railPositions.length);
    railPositions.forEach(([x, z, sx, sz, y], i) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(sx, 0.11, sz);
      dummy.updateMatrix();
      rails.setMatrixAt(i, dummy.matrix);
    });
    scene.add(rails);
  }
  addFence();

  // Éclairage public, bancs, panneaux et petits massifs.
  const benchPoints = [[-12, 15, 0.4], [12, 16, -0.3], [-15, -11, 1.0], [16, -11, -0.6], [24, 1, 0.3], [-8, -30, 0.0], [8, 27, 0.4], [34, -16, 0.1]];
  benchPoints.forEach(([x, z, r]) => createBench(scene, x, z, r));
  const lampPoints = [[-5, 33], [8, 28], [-13, 22], [-16, 7], [8, 7], [18, 18], [12, -9], [-10, -15], [29, -12], [37, 22], [-36, 15], [1, 27]];
  lampPoints.forEach(([x, z]) => createLamp(scene, x, z));
  for (const [x, z] of [[-4, 29], [5, 19], [-22, 12], [21, -15], [22, 21], [-22, -24], [37, 4], [2, 9]]) {
    const bin = new THREE.Group();
    bin.position.set(x, 0.15, z);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.37, 0.82, 8), new THREE.MeshStandardMaterial({ color: 0x657665, roughness: 0.82 }));
    body.position.y = 0.42;
    bin.add(body);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.1, 8), MAT.metal);
    lid.position.y = 0.88;
    bin.add(lid);
    scene.add(bin);
  }

  // Plantations variées : quelques arbres identifiables plus une trame à graine fixe.
  let treeIndex = 0;
  const speciesList = ['round', 'baobab', 'ravinala', 'jacaranda', 'tamarindier', 'pine'];
  function addTree(species, x, z, scale = 1) {
    const id = `tree-${String(++treeIndex).padStart(3, '0')}`;
    const tree = createTree(species, scale, id);
    tree.position.set(x, 0.12, z);
    scene.add(tree);
    register(tree, 2.5);
  }
  const featureTrees = [
    ['baobab', -38, -24, 0.95], ['ravinala', -24, -28, 0.82], ['jacaranda', -42, 18, 0.9],
    ['tamarindier', -21, 20, 0.9], ['ravinala', 23, -32, 0.82], ['jacaranda', 41, -28, 0.86],
    ['baobab', 42, 19, 0.9], ['tamarindier', 42, -7, 0.92], ['ravinala', -39, 5, 0.85],
    ['pine', 7, 24, 0.78], ['round', 13, -31, 0.76], ['jacaranda', -23, -5, 0.8]
  ];
  featureTrees.forEach(([s, x, z, k]) => addTree(s, x, z, k));
  let placed = 0;
  let attempts = 0;
  while (placed < 42 && attempts < 1600) {
    attempts++;
    const x = -51 + random() * 102;
    const z = -37 + random() * 72;
    if (Math.abs(x) < 10 && Math.abs(z) < 8) continue;
    if (Math.abs(x) < 14 && Math.abs(z + 22) < 9) continue;
    if (x > 14 && x < 29 && z > 26 && z < 36) continue;
    if (x > 25 && x < 37 && z < -24 && z > -34) continue;
    if (x > 21 && x < 42 && z > 2 && z < 18 && random() < 0.7) continue;
    if (x < -21 && x > -41 && z > 13 && z < 24 && random() < 0.82) continue;
    const species = speciesList[Math.floor(random() * speciesList.length)];
    const scale = 0.58 + random() * 0.55;
    addTree(species, x, z, scale);
    placed++;
  }

  for (let i = 0; i < 34; i++) {
    const a = random() * Math.PI * 2;
    const x = Math.cos(a) * (16 + random() * 3);
    const z = -22 + Math.sin(a) * (10 + random() * 2);
    createBush(scene, x, z, 0.72 + random() * 0.4, i % 2 ? MAT.leaf : MAT.leafLight);
  }
  for (const [x, z, scale] of [[-27, 7, 1], [-21, 20, 1.1], [-15, -24, 1], [18, -29, .9], [40, -14, 1.1], [41, 27, 1.1], [-43, -17, .9], [3, 25, 1.1]]) {
    createBush(scene, x, z, scale);
  }

  // Les zones sont signalées par les repères curseurs de makeZoneGroup.

  // Les zones de la carte sont cliquables même lorsque l’utilisateur touche leur socle.
  for (const zone of zoneRecords) {
    const object = entities.get(zone.id);
    if (object) {
      focusPoints.set(zone.id, new THREE.Vector3(zone.position[0], 2.0, zone.position[1]));
    }
  }
  focusPoints.set('zone-entree', new THREE.Vector3(0, 2.2, 34));
  focusPoints.set('zone-lac', new THREE.Vector3(0, 2.0, -22));
  focusPoints.set('zone-oiseaux', new THREE.Vector3(-31, 2.0, 18));
  focusPoints.set('building-museum', new THREE.Vector3(0, 2.2, 0));
  focusPoints.set('building-information', new THREE.Vector3(21, 2.0, 31));
  focusPoints.set('building-greenhouse', new THREE.Vector3(31, 2.0, -29));

  return { entities, focusPoints, waterRings, treeCount: treeIndex };
}
