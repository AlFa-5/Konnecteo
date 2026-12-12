import * as THREE from 'three';

export const COLORS = {
  grass: 0x92a975, grassLight: 0xb1c28d, path: 0xd8c49d, pathEdge: 0xb8a37b,
  bark: 0x76523c, leaf: 0x47734f, leafLight: 0x79a567, leafDeep: 0x315e49,
  stone: 0x9a947c, water: 0x5fb2b3, cream: 0xf1e9d9, terracotta: 0xc88453,
  glass: 0x9fc9c1, brass: 0xd0ad69, ink: 0x27483b
};

export const MAT = {
  grass: new THREE.MeshStandardMaterial({ color: COLORS.grass, roughness: 1 }),
  grassLight: new THREE.MeshStandardMaterial({ color: COLORS.grassLight, roughness: 0.95 }),
  path: new THREE.MeshStandardMaterial({ color: COLORS.path, roughness: 0.92 }),
  pathEdge: new THREE.MeshStandardMaterial({ color: COLORS.pathEdge, roughness: 0.96 }),
  bark: new THREE.MeshStandardMaterial({ color: COLORS.bark, roughness: 0.94 }),
  leaf: new THREE.MeshStandardMaterial({ color: COLORS.leaf, roughness: 0.9 }),
  leafLight: new THREE.MeshStandardMaterial({ color: COLORS.leafLight, roughness: 0.9 }),
  leafDeep: new THREE.MeshStandardMaterial({ color: COLORS.leafDeep, roughness: 0.92 }),
  stone: new THREE.MeshStandardMaterial({ color: COLORS.stone, roughness: 1 }),
  terracotta: new THREE.MeshStandardMaterial({ color: COLORS.terracotta, roughness: 0.82 }),
  cream: new THREE.MeshStandardMaterial({ color: COLORS.cream, roughness: 0.84 }),
  glass: new THREE.MeshPhysicalMaterial({ color: COLORS.glass, roughness: 0.19, metalness: 0.1, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
  metal: new THREE.MeshStandardMaterial({ color: 0x40564c, metalness: 0.65, roughness: 0.38 }),
  brass: new THREE.MeshStandardMaterial({ color: COLORS.brass, metalness: 0.48, roughness: 0.42 })
};

const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const sphereGeometry = new THREE.SphereGeometry(1, 12, 9);
const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 1, 10);

export function meshBox(parent, x, y, z, sx, sy, sz, material, options = {}) {
  const mesh = new THREE.Mesh(boxGeometry, material);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  if (options.rotationY) mesh.rotation.y = options.rotationY;
  if (options.castShadow !== false) mesh.castShadow = true;
  if (options.receiveShadow !== false) mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function cylinderBetween(parent, start, end, radius, material, radialSegments = 7) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = new THREE.Vector3().subVectors(b, a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius, direction.length(), radialSegments), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

export function makeLabelSprite(text, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 170;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = options.background ?? '#244b3e';
  ctx.beginPath();
  ctx.roundRect(8, 12, 624, 146, 72);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.25)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = options.color ?? '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 51px Arial, sans-serif';
  ctx.fillText(text, 320, 84, 550);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: true, sizeAttenuation: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(options.width ?? 7.4, options.height ?? 1.95, 1);
  sprite.renderOrder = 4;
  return sprite;
}

export function makeCursorSprite() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#315b43';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(64, 55, 43, 0, Math.PI * 2);
  ctx.moveTo(30, 83);
  ctx.lineTo(64, 151);
  ctx.lineTo(98, 83);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(64, 55, 15, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
  sprite.scale.set(2.0, 2.5, 1);
  sprite.renderOrder = 6;
  return sprite;
}

export function createTree(species, scale = 1, entityId = 'tree') {
  const group = new THREE.Group();
  const plantKey = ({ round: 'plant-arbre-ombre', pine: 'plant-arbre-ombre' })[species] ?? `plant-${species}`;
  group.userData = { entityId, entityType: 'plant', plantKey };
  group.scale.setScalar(scale);
  const trunkHeight = species === 'baobab' ? 3.2 : species === 'ravinala' ? 3.2 : 2.55;
  const trunkRadius = species === 'baobab' ? 0.48 : species === 'ravinala' ? 0.23 : 0.2;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkRadius * 0.78, trunkRadius * 1.28, trunkHeight, 8), MAT.bark);
  trunk.position.y = trunkHeight / 2;
  trunk.castShadow = true;
  group.add(trunk);

  if (species === 'baobab') {
    for (let i = 0; i < 4; i++) {
      const angle = (Math.PI * 2 * i) / 4 + 0.3;
      cylinderBetween(group, [0, 2.35, 0], [Math.cos(angle) * 1.2, 3.45 + (i % 2) * 0.3, Math.sin(angle) * 1.2], 0.14, MAT.bark, 6);
    }
    [[0, 3.6, 0, 1.25], [-.85, 3.65, .1, .72], [.74, 3.8, -.2, .78], [.15, 4.25, .55, .65]].forEach(([x, y, z, r], i) => {
      const canopy = new THREE.Mesh(sphereGeometry, i % 2 ? MAT.leafLight : MAT.leafDeep);
      canopy.position.set(x, y, z);
      canopy.scale.set(r * 1.15, r * 0.72, r);
      canopy.castShadow = true;
      group.add(canopy);
    });
  } else if (species === 'ravinala') {
    const crownY = 3.1;
    for (let i = 0; i < 9; i++) {
      const angle = (Math.PI * 2 * i) / 9;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), i % 3 === 0 ? MAT.leafLight : MAT.leaf);
      leaf.position.set(Math.cos(angle) * 1.05, crownY + 0.45 + (i % 3) * 0.08, Math.sin(angle) * 1.05);
      leaf.scale.set(0.24, 1.65, 0.13);
      leaf.rotation.z = Math.cos(angle) * -0.56;
      leaf.rotation.x = Math.sin(angle) * 0.55;
      leaf.rotation.y = -angle;
      leaf.castShadow = true;
      group.add(leaf);
    }
    const central = new THREE.Mesh(sphereGeometry, MAT.leafDeep);
    central.position.y = 3.65;
    central.scale.set(0.48, 0.55, 0.46);
    group.add(central);
  } else if (species === 'pine') {
    for (let i = 0; i < 4; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.25 - i * 0.19, 1.65, 8), i % 2 ? MAT.leafDeep : MAT.leaf);
      cone.position.y = 2.0 + i * 0.78;
      cone.castShadow = true;
      group.add(cone);
    }
  } else {
    const r = species === 'jacaranda' ? 1.15 : 1.28;
    const clusters = [[0, 3.2, 0, r], [-.8, 2.85, .25, .78], [.75, 2.95, -.2, .82], [.2, 3.75, .25, .86], [-.2, 2.8, -.7, .65]];
    clusters.forEach(([x, y, z, size], index) => {
      const canopy = new THREE.Mesh(sphereGeometry, species === 'jacaranda' && index === 3 ? new THREE.MeshStandardMaterial({ color: 0x7694a8, roughness: 0.9 }) : (index % 2 ? MAT.leafLight : MAT.leaf));
      canopy.position.set(x, y, z);
      canopy.scale.set(size, size * 0.82, size * 0.92);
      canopy.castShadow = true;
      group.add(canopy);
    });
  }
  return group;
}

export function createBush(parent, x, z, scale = 1, material = MAT.leafLight) {
  const group = new THREE.Group();
  group.position.set(x, 0.15, z);
  group.scale.setScalar(scale);
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(sphereGeometry, i === 1 ? MAT.leaf : material);
    puff.position.set((i - 1) * 0.48, 0.34 + (i === 1 ? 0.15 : 0), i % 2 ? 0.18 : -0.12);
    puff.scale.set(0.58, 0.52, 0.5);
    puff.castShadow = true;
    group.add(puff);
  }
  parent.add(group);
  return group;
}

export function createFlower(parent, x, z, petalColor = 0xd98c75, size = 1) {
  const flower = new THREE.Group();
  flower.position.set(x, 0.18, z);
  flower.scale.setScalar(size);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.58, 5), MAT.leafDeep);
  stem.position.y = 0.29;
  flower.add(stem);
  const petalMat = new THREE.MeshStandardMaterial({ color: petalColor, roughness: 0.72 });
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const petal = new THREE.Mesh(sphereGeometry, petalMat);
    petal.position.set(Math.cos(angle) * 0.19, 0.62, Math.sin(angle) * 0.19);
    petal.scale.set(0.16, 0.1, 0.23);
    petal.rotation.y = -angle;
    flower.add(petal);
  }
  const heart = new THREE.Mesh(sphereGeometry, MAT.brass);
  heart.position.y = 0.65;
  heart.scale.setScalar(0.1);
  flower.add(heart);
  parent.add(flower);
  return flower;
}

export function createRock(parent, x, z, scale = 1, color) {
  const material = color ? new THREE.MeshStandardMaterial({ color, roughness: 0.96 }) : MAT.stone;
  const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), material);
  rock.position.set(x, 0.36 * scale, z);
  rock.scale.set(0.75 * scale, 0.54 * scale, 0.84 * scale);
  rock.rotation.set(Math.random() * 0.2, Math.random() * Math.PI, Math.random() * 0.14);
  rock.castShadow = true;
  parent.add(rock);
  return rock;
}

export function createBench(parent, x, z, rotation = 0) {
  const group = new THREE.Group();
  group.position.set(x, 0.18, z);
  group.rotation.y = rotation;
  for (let i = 0; i < 4; i++) meshBox(group, (i - 1.5) * 0.23, 0.76, 0, 0.2, 0.13, 1.5, MAT.terracotta);
  for (const side of [-0.52, 0.52]) {
    meshBox(group, side, 0.42, 0, 0.12, 0.72, 0.12, MAT.metal);
    meshBox(group, side, 0.9, -0.56, 0.12, 0.12, 0.12, MAT.metal);
    meshBox(group, side, 0.9, 0.52, 0.12, 0.12, 0.12, MAT.metal);
  }
  parent.add(group);
  return group;
}

export function createLamp(parent, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0.15, z);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 3.6, 8), MAT.metal);
  post.position.y = 1.8;
  group.add(post);
  meshBox(group, 0, 3.67, 0, 0.68, 0.18, 0.68, MAT.brass);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf8d99d }));
  glow.position.y = 3.54;
  group.add(glow);
  parent.add(group);
  return group;
}

export function createPath(parent, points, width, material = MAT.path) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0.14, z)));
  const samples = Math.max(24, points.length * 14);
  const vertices = [];
  const indices = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const point = curve.getPoint(t);
    const tangent = curve.getTangent(t).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).multiplyScalar(width / 2);
    vertices.push(point.x + side.x, 0.16, point.z + side.z, point.x - side.x, 0.16, point.z - side.z);
    if (i < samples) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.material.side = THREE.DoubleSide;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createOval(parent, x, z, rx, rz, color, y = 0.19, opacity = 1) {
  const material = new THREE.MeshStandardMaterial({ color, roughness: 0.95, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(1, 56), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.scale.set(rx, rz, 1);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createTextSign(parent, text, x, y, z, width = 5.8, height = 1.1, color = '#244b3e') {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(8, 8, 984, 204, 34);
  ctx.fill();
  ctx.strokeStyle = '#d9c28f';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.fillStyle = '#fff9eb';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 76px Georgia, serif';
  ctx.fillText(text, 500, 112, 900);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent: true }));
  sign.position.set(x, y, z);
  parent.add(sign);
  return sign;
}

export function makeZoneGroup(parent, zone, color = 0x9eb18b) {
  const [x, z] = zone.position;
  const [rx, rz] = zone.radius;
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.userData = { entityId: zone.id, entityType: 'zone', selectionRadius: [rx, rz] };
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.14, 56), new THREE.MeshStandardMaterial({ color, roughness: 0.98 }));
  ground.position.y = 0.11;
  ground.scale.set(rx, 1, rz);
  ground.receiveShadow = true;
  ground.userData = { entityId: zone.id, entityType: 'zone', selectionRadius: [rx, rz] };
  group.add(ground);
  const edging = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 5, 56), new THREE.MeshStandardMaterial({ color: 0xe5d7b9, roughness: 0.9 }));
  edging.rotation.x = Math.PI / 2;
  edging.position.y = 0.2;
  edging.scale.set(rx, rz, 1);
  group.add(edging);
  // Repère de localisation orienté vers la caméra, à la place du nom flottant.
  const marker = makeCursorSprite();
  marker.position.set(0, 8.5, 0);
  group.add(marker);
  parent.add(group);
  return group;
}

export function makeWater(parent, x, z, rx, rz) {
  const count = 80;
  const vertices = [x, 0.33, z];
  const indices = [];
  const wobble = [1.0, 0.93, 1.08, 0.97, 1.02, 0.9, 1.04, 0.96];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const factor = wobble[Math.floor((i / count) * wobble.length)];
    vertices.push(x + Math.cos(angle) * rx * factor, 0.33, z + Math.sin(angle) * rz * factor);
    if (i < count) indices.push(0, i + 1, ((i + 1) % count) + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const water = new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({ color: COLORS.water, roughness: 0.18, metalness: 0.13, clearcoat: 0.7, transparent: true, opacity: 0.91, side: THREE.DoubleSide }));
  water.position.y = 0.02;
  water.userData = { entityId: 'zone-lac', entityType: 'zone', selectionRadius: [rx, rz] };
  parent.add(water);
  return water;
}

export function createLemur(parent, x, z, scale, id) {
  const group = new THREE.Group();
  group.position.set(x, 0.2, z);
  group.scale.setScalar(scale);
  group.userData = { entityId: id, entityType: 'animal', animalKey: 'animal-lemur-catta' };
  const grey = new THREE.MeshStandardMaterial({ color: 0xaaa99c, roughness: 0.83 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xe4dfce, roughness: 0.86 });
  const black = new THREE.MeshStandardMaterial({ color: 0x292d2a, roughness: 0.6 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), grey);
  body.position.set(0, 0.9, 0);
  body.scale.set(0.72, 1.1, 0.8);
  group.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), cream);
  head.position.set(0, 1.7, 0.17);
  group.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.23, 8, 6), black);
  face.position.set(0, 1.68, 0.45);
  face.scale.set(0.8, 0.85, 0.45);
  group.add(face);
  for (const eyeX of [-0.11, 0.11]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), new THREE.MeshBasicMaterial({ color: 0xf6e7bd }));
    eye.position.set(eyeX, 1.75, 0.62);
    group.add(eye);
  }
  const tailPoints = [];
  for (let i = 0; i < 6; i++) tailPoints.push([Math.sin(i * 0.45) * 0.2, 0.8 + i * 0.48, -0.26 - i * 0.12]);
  for (let i = 0; i < tailPoints.length - 1; i++) cylinderBetween(group, tailPoints[i], tailPoints[i + 1], 0.095, i % 2 ? black : cream, 6);
  for (const legX of [-0.3, 0.3]) cylinderBetween(group, [legX, 0.72, 0], [legX * 1.1, 0.16, 0.12], 0.1, grey, 6);
  parent.add(group);
  return group;
}

export function createTortoise(parent, x, z, id) {
  const group = new THREE.Group();
  group.position.set(x, 0.22, z);
  group.userData = { entityId: id, entityType: 'animal', animalKey: 'animal-tortue' };
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 8), new THREE.MeshStandardMaterial({ color: 0x867245, roughness: 0.83 }));
  shell.position.y = 0.52;
  shell.scale.set(1, 0.66, 0.76);
  group.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.09, 6, 16), new THREE.MeshStandardMaterial({ color: 0xc0a269, roughness: 0.8 }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.42;
  rim.scale.set(1.15, 0.8, 1);
  group.add(rim);
  const skin = new THREE.MeshStandardMaterial({ color: 0x79825e, roughness: 0.9 });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), skin);
  head.position.set(0, 0.42, 0.77);
  group.add(head);
  for (const legX of [-0.46, 0.46]) for (const legZ of [-0.4, 0.4]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.36, 7), skin);
    leg.position.set(legX, 0.2, legZ);
    group.add(leg);
  }
  parent.add(group);
  return group;
}

export function createFlowerBed(parent, x, z, rx, rz) {
  const colors = [0xd77b66, 0xf2d184, 0xa887ba, 0xefb2a0];
  const count = 28;
  const petalMatrices = new Map(colors.map((color) => [color, []]));
  const stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.025, 0.035, 0.58, 5), MAT.leafDeep, count);
  const hearts = new THREE.InstancedMesh(sphereGeometry, MAT.brass, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 28; i++) {
    const a = i * 2.399;
    const r = Math.sqrt((i + 0.35) / 29);
    const fx = x + Math.cos(a) * r * rx;
    const fz = z + Math.sin(a) * r * rz;
    const scale = 0.48 + (i % 3) * 0.1;
    dummy.position.set(fx, 0.18 + 0.29 * scale, fz);
    dummy.scale.setScalar(scale);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    stems.setMatrixAt(i, dummy.matrix);
    const color = colors[i % colors.length];
    for (let petalIndex = 0; petalIndex < 5; petalIndex++) {
      const angle = (petalIndex * Math.PI * 2) / 5;
      dummy.position.set(fx + Math.cos(angle) * 0.19 * scale, 0.18 + 0.62 * scale, fz + Math.sin(angle) * 0.19 * scale);
      dummy.rotation.set(0, -angle, 0);
      dummy.scale.set(0.16 * scale, 0.1 * scale, 0.23 * scale);
      dummy.updateMatrix();
      petalMatrices.get(color).push(dummy.matrix.clone());
    }
    dummy.position.set(fx, 0.18 + 0.65 * scale, fz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(0.1 * scale);
    dummy.updateMatrix();
    hearts.setMatrixAt(i, dummy.matrix);
  }
  stems.instanceMatrix.needsUpdate = true;
  hearts.instanceMatrix.needsUpdate = true;
  parent.add(stems, hearts);
  for (const [color, matrices] of petalMatrices) {
    const petals = new THREE.InstancedMesh(sphereGeometry, new THREE.MeshStandardMaterial({ color, roughness: 0.72 }), matrices.length);
    matrices.forEach((matrix, i) => petals.setMatrixAt(i, matrix));
    petals.instanceMatrix.needsUpdate = true;
    parent.add(petals);
  }
}
