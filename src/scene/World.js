import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildPark } from './park.js';

export class ParkWorld {
  constructor(container, zoneRecords, onSelect) {
    this.container = container;
    this.onSelect = onSelect;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#dce7db');
    this.scene.fog = new THREE.Fog('#dce7db', 155, 270);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 320);
    this.camera.position.set(89, 101, 132);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    // Coupe les géométries qui débordent des limites physiques du socle (118 × 94).
    this.renderer.clippingPlanes = [
      new THREE.Plane(new THREE.Vector3(1, 0, 0), 59),
      new THREE.Plane(new THREE.Vector3(-1, 0, 0), 59),
      new THREE.Plane(new THREE.Vector3(0, 0, 1), 47),
      new THREE.Plane(new THREE.Vector3(0, 0, -1), 47)
    ];
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.setAttribute('aria-label', 'Scène 3D du parc, cliquer sur un élément pour obtenir des informations');
    container.appendChild(this.renderer.domElement);

    const hemisphere = new THREE.HemisphereLight(0xeaf2df, 0x64775a, 2.0);
    this.scene.add(hemisphere);
    const sun = new THREE.DirectionalLight(0xfff0cf, 2.8);
    sun.position.set(-46, 82, 58);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -64;
    sun.shadow.camera.right = 64;
    sun.shadow.camera.top = 64;
    sun.shadow.camera.bottom = -64;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 220;
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.09;
    this.scene.add(sun);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.minDistance = 14;
    this.controls.maxDistance = 215;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.target.set(0, 0.5, 0);
    this.controls.update();

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.selectionRing = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.065, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xe32636, transparent: true, opacity: 0.98, depthTest: true })
    );
    this.selectionRing.rotation.x = Math.PI / 2;
    this.selectionRing.visible = false;
    this.selectionRing.renderOrder = 5;
    this.scene.add(this.selectionRing);

    const park = buildPark(this.scene, zoneRecords);
    this.entities = park.entities;
    this.focusPoints = park.focusPoints;
    this.waterRings = park.waterRings;
    this.treeCount = park.treeCount;
    this.selectedId = null;
    this.transition = null;
    this.pointerStart = null;
    this.clock = new THREE.Clock();

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.handleDown = (event) => { this.pointerStart = { x: event.clientX, y: event.clientY }; };
    this.handleUp = (event) => {
      if (!this.pointerStart) return;
      const moved = Math.hypot(event.clientX - this.pointerStart.x, event.clientY - this.pointerStart.y);
      this.pointerStart = null;
      if (moved > 6) return;
      this.pick(event);
    };
    this.renderer.domElement.addEventListener('pointerdown', this.handleDown);
    this.renderer.domElement.addEventListener('pointerup', this.handleUp);
    this.animate = this.animate.bind(this);
    this.frame = requestAnimationFrame(this.animate);
  }

  resize() {
    if (!this.container) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  findEntityIdByDataKey(key, dataKey) {
    for (const [id, object] of this.entities) {
      if (object.userData?.[dataKey] === key) return id;
    }
    return null;
  }

  pick(event) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const intersections = this.raycaster.intersectObjects(this.scene.children, true);
    for (const hit of intersections) {
      let node = hit.object;
      while (node && !node.userData?.entityId) node = node.parent;
      if (node?.userData?.entityId) {
        this.selectEntity(node.userData.entityId, true);
        return;
      }
    }
  }

  selectEntity(id, clicked = false) {
    const object = this.entities.get(id);
    if (!object) return false;
    this.selectedId = id;
    const meta = object.userData ?? {};
    const point = new THREE.Vector3();
    object.getWorldPosition(point);
    const [rx, rz] = Array.isArray(meta.selectionRadius) ? meta.selectionRadius : [1.5, 1.5];
    this.selectionRing.position.set(point.x, 0.34, point.z);
    const radius = Math.max(1.1, rx, rz);
    this.selectionRing.scale.set(radius, radius, 1);
    this.selectionRing.visible = meta.entityType === 'zone';
    this.onSelect?.({ id, meta, object, clicked });
    return true;
  }

  focusEntity(id, aerial = false) {
    let target = this.focusPoints.get(id);
    const object = this.entities.get(id);
    if (!target && object) {
      target = new THREE.Vector3();
      object.getWorldPosition(target);
      target.y += 1.2;
    }
    if (!target) return;
    const meta = object?.userData ?? {};
    const [rx = 2, rz = 2] = Array.isArray(meta.selectionRadius) ? meta.selectionRadius : [2, 2];
    const scale = Math.max(rx, rz);
    const offset = aerial
      ? new THREE.Vector3(0.01, 88, 0.01)
      : new THREE.Vector3(Math.max(15, scale * 0.95), Math.max(18, scale * 2.15), Math.max(19, scale * 1.15));
    this.moveCamera(target.clone().add(offset), target.clone());
  }

  moveCamera(position, target, duration = 900) {
    this.transition = {
      start: performance.now(), duration,
      fromPosition: this.camera.position.clone(), toPosition: position,
      fromTarget: this.controls.target.clone(), toTarget: target
    };
  }

  resetCamera() {
    this.transition = {
      start: performance.now(), duration: 1100,
      fromPosition: this.camera.position.clone(), toPosition: new THREE.Vector3(89, 101, 132),
      fromTarget: this.controls.target.clone(), toTarget: new THREE.Vector3(0, 0.5, 0)
    };
    this.selectionRing.visible = false;
    this.selectedId = null;
  }

  zoom(factor) {
    const direction = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
    direction.multiplyScalar(factor);
    const length = THREE.MathUtils.clamp(direction.length(), this.controls.minDistance, this.controls.maxDistance);
    direction.setLength(length);
    this.camera.position.copy(this.controls.target).add(direction);
    this.controls.update();
  }

  animate() {
    const now = performance.now();
    if (this.transition) {
      const t = Math.min(1, (now - this.transition.start) / this.transition.duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.camera.position.lerpVectors(this.transition.fromPosition, this.transition.toPosition, eased);
      this.controls.target.lerpVectors(this.transition.fromTarget, this.transition.toTarget, eased);
      if (t >= 1) this.transition = null;
    }
    this.controls.update();
    const elapsed = this.clock.getElapsedTime();
    this.waterRings.forEach((ring, i) => {
      const pulse = 0.84 + Math.sin(elapsed * 1.4 + i * 0.85) * 0.1;
      ring.scale.set(1.4 * pulse, 0.68 * pulse, 1);
      ring.material.opacity = 0.17 + (pulse - 0.74) * 0.45;
    });
    this.renderer.render(this.scene, this.camera);
    this.frame = requestAnimationFrame(this.animate);
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    this.resizeObserver?.disconnect();
    this.renderer.domElement.removeEventListener('pointerdown', this.handleDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handleUp);
    this.controls.dispose();
    this.renderer.dispose();
    this.container.replaceChildren();
  }
}
