// Gallery architecture: reflective polished floor, curved wall with panel
// insets, colonnade, emissive light strips, ceiling ring fixtures and
// drifting dust. Repeats are InstancedMesh (one draw call each) — the counts
// here are the counts in core/perfBudget.js ENVIRONMENT.
import * as THREE from 'three';
import { GEOMETRY_SEGMENTS, ENVIRONMENT } from '../core/perfBudget.js';
import { seededRandom, ringLayout } from '../core/layout.js';
import { makeFloorTexture, makeBrushedMetalTexture, makeGlowSprite } from './textures.js';

export function createEnvironment({ roomRadius = 6.5, wallHeight = 4.2, maxAnisotropy = 4 } = {}) {
  const group = new THREE.Group();
  group.name = 'environment';
  const brushed = makeBrushedMetalTexture(maxAnisotropy);

  // --- Floor: clearcoat physical material over the procedural stone.
  // Reflections come from the PMREM environment + per-exhibit glow discs;
  // a planar Reflector would double the scene draw for one surface, which
  // the perf budget deliberately refuses on a standalone GPU.
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(roomRadius, GEOMETRY_SEGMENTS.floor.radial),
    new THREE.MeshPhysicalMaterial({
      map: makeFloorTexture(maxAnisotropy),
      roughness: 0.28,
      metalness: 0.3,
      clearcoat: 0.7,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.0,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // --- Curved wall + ceiling disc.
  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(roomRadius, roomRadius, wallHeight, GEOMETRY_SEGMENTS.wall.radial, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x16223a, roughness: 0.85, metalness: 0.05, side: THREE.BackSide }),
  );
  wall.position.y = wallHeight / 2;
  wall.receiveShadow = true;
  group.add(wall);

  const ceiling = new THREE.Mesh(
    new THREE.CircleGeometry(roomRadius, GEOMETRY_SEGMENTS.floor.radial),
    new THREE.MeshStandardMaterial({ color: 0x101a2e, roughness: 0.9, metalness: 0.05 }),
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = wallHeight;
  group.add(ceiling);

  // --- Ceiling ring fixtures (emissive; bloom softly on desktop).
  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xbfdbfe,
    emissiveIntensity: 2.4,
    roughness: 0.4,
  });
  for (const [radius, y, intensity] of [[2.6, 3.9, 2.4], [4.1, 4.02, 1.5], [1.2, 3.78, 1.9]]) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.04, GEOMETRY_SEGMENTS.ceilingRing.radial, GEOMETRY_SEGMENTS.ceilingRing.tubular),
      ringMaterial.clone(),
    );
    ring.material.emissiveIntensity = intensity;
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(ring);
  }

  // --- Colonnade: 8 columns + caps, instanced, just inside the wall.
  const columnMaterial = new THREE.MeshPhysicalMaterial({
    map: brushed,
    roughness: 0.42,
    metalness: 0.55,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.8,
  });
  const dummy = new THREE.Object3D();
  const columnGeo = new THREE.CylinderGeometry(0.17, 0.21, wallHeight, GEOMETRY_SEGMENTS.column.radial);
  const columns = new THREE.InstancedMesh(columnGeo, columnMaterial, ENVIRONMENT.columns);
  const capGeo = new THREE.CylinderGeometry(0.3, 0.22, 0.18, GEOMETRY_SEGMENTS.column.radial);
  const caps = new THREE.InstancedMesh(capGeo, columnMaterial, ENVIRONMENT.columns);
  ringLayout(ENVIRONMENT.columns, { radius: roomRadius - 0.55, startAngle: Math.PI / ENVIRONMENT.columns })
    .forEach((p, i) => {
      dummy.position.set(p.x, wallHeight / 2, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      columns.setMatrixAt(i, dummy.matrix);
      dummy.position.y = wallHeight - 0.09;
      dummy.updateMatrix();
      caps.setMatrixAt(i, dummy.matrix);
    });
  columns.receiveShadow = true;
  group.add(columns, caps);

  // --- Vertical light strips between columns (instanced emissive boxes).
  const stripMaterial = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.7,
    roughness: 0.4,
  });
  const strips = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.05, wallHeight - 0.7, 0.03),
    stripMaterial,
    ENVIRONMENT.lightStrips,
  );
  ringLayout(ENVIRONMENT.lightStrips, { radius: roomRadius - 0.18 }).forEach((p, i) => {
    dummy.position.set(p.x, wallHeight / 2, p.z);
    dummy.rotation.set(0, p.facingAngle, 0);
    dummy.updateMatrix();
    strips.setMatrixAt(i, dummy.matrix);
  });
  group.add(strips);

  // --- Wall panel insets (instanced planes, subtle two-tone architecture).
  const panels = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1.5, 2.6),
    new THREE.MeshStandardMaterial({ color: 0x1b2a47, roughness: 0.7, metalness: 0.15 }),
    ENVIRONMENT.columns * 2,
  );
  ringLayout(ENVIRONMENT.columns * 2, { radius: roomRadius - 0.06, startAngle: Math.PI / (ENVIRONMENT.columns * 2) })
    .forEach((p, i) => {
      dummy.position.set(p.x, 1.9, p.z);
      dummy.rotation.set(0, p.facingAngle, 0);
      dummy.updateMatrix();
      panels.setMatrixAt(i, dummy.matrix);
    });
  group.add(panels);

  // --- Dust motes drifting in the light (single Points draw call).
  const rand = seededRandom(20261215);
  const positions = new Float32Array(ENVIRONMENT.particles * 3);
  for (let i = 0; i < ENVIRONMENT.particles; i += 1) {
    const r = Math.sqrt(rand()) * (roomRadius - 0.8);
    const a = rand() * Math.PI * 2;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = 0.25 + rand() * (wallHeight - 0.6);
    positions[i * 3 + 2] = Math.sin(a) * r;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: makeGlowSprite(),
      color: 0xbfdbfe,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    }),
  );
  group.add(dust);

  return {
    group,
    /** Governor hook: draw only a fraction of the dust. */
    setParticleFraction(fraction) {
      const count = Math.floor(ENVIRONMENT.particles * Math.min(Math.max(fraction, 0), 1));
      dustGeo.setDrawRange(0, count);
      dust.visible = count > 0;
    },
    update(dt, t) {
      dust.rotation.y = t * 0.008;
      dust.position.y = Math.sin(t * 0.11) * 0.05;
      stripMaterial.emissiveIntensity = 1.7 + Math.sin(t * 0.7) * 0.12;
    },
  };
}
