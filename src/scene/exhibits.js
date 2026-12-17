// Composite procedural sculptures — every exhibit is a multi-part build
// driven by its catalogue `composition` block, never a lone primitive:
//   core sculpture + glowing inner core + tilted halo ring +
//   instanced satellite belt + instanced shard crown,
// on a three-part pedestal (base / column / cap) with a per-exhibit accent
// ring, floor glow disc and a focus ring that fades in on hover/selection.
// Selection feedback is smoothed with frame-rate-independent damping
// (core/layout.damp) — scale, emissive, halo speed and ring opacity all
// ease instead of snapping.
import * as THREE from 'three';
import { GEOMETRY_SEGMENTS } from '../core/perfBudget.js';
import { damp, ringLayout, seededRandom } from '../core/layout.js';
import { bobOffset, motionScale, pulse, spinDelta } from '../core/animation.js';
import { makeBrushedMetalTexture, makeGlowSprite } from './textures.js';

function coreGeometry(name) {
  const s = GEOMETRY_SEGMENTS;
  switch (name) {
    case 'torusKnot': return new THREE.TorusKnotGeometry(0.34, 0.115, s.torusKnot.tubular, s.torusKnot.radial);
    case 'icosahedron': return new THREE.IcosahedronGeometry(0.5, s.icosahedron.detail);
    case 'octahedron': return new THREE.OctahedronGeometry(0.55, s.octahedron.detail);
    case 'dodecahedron': return new THREE.DodecahedronGeometry(0.5, s.dodecahedron.detail);
    case 'cone': return new THREE.ConeGeometry(0.44, 0.92, s.cone.radial);
    case 'torus': return new THREE.TorusGeometry(0.44, 0.155, s.torus.tubular, s.torus.radial);
    default: throw new Error(`Unknown geometry: ${name}`);
  }
}

// Shared geometries (built once, reused by all six exhibits).
const shared = {
  halo: new THREE.TorusGeometry(1, 0.016, GEOMETRY_SEGMENTS.halo.radial, GEOMETRY_SEGMENTS.halo.tubular),
  innerCore: new THREE.IcosahedronGeometry(0.5, GEOMETRY_SEGMENTS.innerCore.detail),
  satellite: new THREE.IcosahedronGeometry(0.055, GEOMETRY_SEGMENTS.satellite.detail),
  shard: new THREE.ConeGeometry(0.045, 0.22, GEOMETRY_SEGMENTS.shard.radial),
  pedestalBase: new THREE.CylinderGeometry(0.68, 0.78, 0.14, GEOMETRY_SEGMENTS.pedestalBase.radial),
  pedestalColumn: new THREE.CylinderGeometry(0.4, 0.5, 0.72, GEOMETRY_SEGMENTS.pedestalColumn.radial),
  pedestalCap: new THREE.CylinderGeometry(0.56, 0.46, 0.14, GEOMETRY_SEGMENTS.pedestalCap.radial),
  accentRing: new THREE.TorusGeometry(0.5, 0.018, GEOMETRY_SEGMENTS.accentRing.radial, GEOMETRY_SEGMENTS.accentRing.tubular),
  focusRing: new THREE.TorusGeometry(0.72, 0.012, GEOMETRY_SEGMENTS.focusRing.radial, GEOMETRY_SEGMENTS.focusRing.tubular),
  glowDisc: new THREE.CircleGeometry(1.05, GEOMETRY_SEGMENTS.glowDisc.radial),
};

export function createExhibits(catalogue, { maxAnisotropy = 4, reducedMotion = false } = {}) {
  let motion = motionScale(reducedMotion);
  const group = new THREE.Group();
  group.name = 'exhibits';
  const glowSprite = makeGlowSprite();
  const pedestalMaterial = new THREE.MeshPhysicalMaterial({
    map: makeBrushedMetalTexture(maxAnisotropy),
    roughness: 0.42,
    metalness: 0.55,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.8,
  });

  const layout = ringLayout(catalogue.exhibits.length, { radius: catalogue.gallery.ringRadius });
  const dummy = new THREE.Object3D();
  const exhibits = catalogue.exhibits.map((data, i) => {
    const pos = layout[i];
    const color = new THREE.Color(data.color);
    const accent = new THREE.Color(data.accent);
    const rand = seededRandom(1000 + i * 7919);

    const root = new THREE.Group();
    root.position.set(pos.x, 0, pos.z);
    root.rotation.y = pos.facingAngle;

    // --- Pedestal: base / column / cap (all shadow casters + receivers).
    const pedestalH = data.layout.pedestalHeight;
    const base = new THREE.Mesh(shared.pedestalBase, pedestalMaterial);
    base.position.y = 0.07;
    const column = new THREE.Mesh(shared.pedestalColumn, pedestalMaterial);
    column.position.y = 0.14 + 0.36;
    const cap = new THREE.Mesh(shared.pedestalCap, pedestalMaterial);
    cap.position.y = pedestalH - 0.07;
    for (const part of [base, column, cap]) {
      part.castShadow = true;
      part.receiveShadow = true;
      root.add(part);
    }

    // Accent ring on the cap + glow pool on the floor, tinted per exhibit.
    const accentRing = new THREE.Mesh(
      shared.accentRing,
      new THREE.MeshStandardMaterial({ color: data.color, emissive: color, emissiveIntensity: 1.6, roughness: 0.4 }),
    );
    accentRing.rotation.x = Math.PI / 2;
    accentRing.position.y = pedestalH + 0.005;
    root.add(accentRing);

    const glow = new THREE.Mesh(
      shared.glowDisc,
      new THREE.MeshBasicMaterial({
        map: glowSprite,
        color: accent,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.012;
    root.add(glow);

    // --- Sculpture assembly (bobs + spins as one, parts counter-rotate).
    const sculpture = new THREE.Group();
    sculpture.position.y = data.layout.exhibitHeight;
    root.add(sculpture);

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: data.color,
      emissive: color,
      emissiveIntensity: 0.07,
      clearcoatRoughness: 0.18,
      ...data.material,
    });
    const core = new THREE.Mesh(coreGeometry(data.geometry), coreMaterial);
    core.castShadow = true;
    core.userData.exhibitId = data.id;
    sculpture.add(core);

    const inner = new THREE.Mesh(
      shared.innerCore,
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: accent,
        emissiveIntensity: 1.9,
        roughness: 0.3,
        transparent: true,
        opacity: 0.92,
      }),
    );
    inner.scale.setScalar(data.composition.innerCoreScale);
    sculpture.add(inner);

    // Halo + satellite belt share a tilted orbit group.
    const orbit = new THREE.Group();
    orbit.rotation.x = data.composition.haloTilt;
    sculpture.add(orbit);
    const halo = new THREE.Mesh(
      shared.halo,
      new THREE.MeshStandardMaterial({ color: data.accent, emissive: accent, emissiveIntensity: 1.15, roughness: 0.35, metalness: 0.4 }),
    );
    halo.scale.setScalar(data.composition.haloRadius);
    orbit.add(halo);

    const satellites = new THREE.InstancedMesh(
      shared.satellite,
      new THREE.MeshPhysicalMaterial({ color: data.accent, emissive: accent, emissiveIntensity: 0.55, roughness: 0.2, metalness: 0.6, clearcoat: 0.6 }),
      Math.max(data.composition.satellites, 1),
    );
    for (let sIdx = 0; sIdx < data.composition.satellites; sIdx += 1) {
      const a = (sIdx / data.composition.satellites) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * data.composition.haloRadius, 0, Math.sin(a) * data.composition.haloRadius);
      dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      dummy.scale.setScalar(0.8 + rand() * 0.7);
      dummy.updateMatrix();
      satellites.setMatrixAt(sIdx, dummy.matrix);
    }
    satellites.count = data.composition.satellites;
    orbit.add(satellites);

    // Shard crown: small cones spiralling above the core, points outward.
    const shards = new THREE.InstancedMesh(
      shared.shard,
      new THREE.MeshPhysicalMaterial({ color: data.color, emissive: color, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.3, clearcoat: 0.8, flatShading: true }),
      Math.max(data.composition.shards, 1),
    );
    for (let sIdx = 0; sIdx < data.composition.shards; sIdx += 1) {
      const t = data.composition.shards === 1 ? 0 : sIdx / (data.composition.shards - 1);
      const a = t * Math.PI * 4 + i;
      const r = 0.62 - t * 0.3;
      dummy.position.set(Math.cos(a) * r, -0.35 + t * 1.05, Math.sin(a) * r);
      dummy.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7);
      dummy.scale.setScalar(0.75 + rand() * 0.8);
      dummy.updateMatrix();
      shards.setMatrixAt(sIdx, dummy.matrix);
    }
    shards.count = data.composition.shards;
    sculpture.add(shards);

    // Focus ring at the pedestal base — the hover/selection affordance.
    const focusRing = new THREE.Mesh(
      shared.focusRing,
      new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0, depthWrite: false }),
    );
    focusRing.rotation.x = Math.PI / 2;
    focusRing.position.y = 0.03;
    root.add(focusRing);

    // Accent spot from above (shadowless; one shadow light total).
    const spot = new THREE.SpotLight(0xffffff, 9, 6, Math.PI / 7, 0.6, 1.7);
    spot.position.set(pos.x * 0.82, 3.6, pos.z * 0.82);
    spot.target.position.set(pos.x, 1.4, pos.z);
    group.add(spot, spot.target);

    group.add(root);

    return {
      data,
      root,
      sculpture,
      core,
      orbit,
      shards,
      focusRing,
      accentRing,
      glow,
      coreMaterial,
      position: new THREE.Vector3(pos.x, data.layout.exhibitHeight, pos.z),
      // Animated visual state (damped toward targets every frame).
      visual: { scale: 1, emissive: 0.07, ringOpacity: 0, ringScale: 0.9, spinBoost: 1 },
      targets: { scale: 1, emissive: 0.07, ringOpacity: 0, ringScale: 0.9, spinBoost: 1 },
      phase: i * 1.37,
    };
  });

  const byId = new Map(exhibits.map((e) => [e.data.id, e]));

  return {
    group,
    exhibits,
    byId,
    /** Reduced-motion toggle (settings.js): freezes bob/spin/pulse. */
    setReducedMotion(value) { motion = motionScale(value); },

    /** Raycast targets (cores only — one hit proxy per exhibit). */
    hitMeshes: exhibits.map((e) => e.core),

    /** Translate selection-machine state into per-exhibit visual targets. */
    applyState(state) {
      for (const e of exhibits) {
        const isSelected = state.selectedId === e.data.id;
        const isHovered = state.hoverId === e.data.id;
        e.targets = isSelected
          ? { scale: 1.22, emissive: 0.5, ringOpacity: 0.95, ringScale: 1.12, spinBoost: 2.6 }
          : isHovered
            ? { scale: 1.08, emissive: 0.28, ringOpacity: 0.55, ringScale: 1.0, spinBoost: 1.7 }
            : { scale: 1, emissive: 0.07, ringOpacity: 0, ringScale: 0.9, spinBoost: 1 };
      }
    },

    update(dt, t) {
      for (const e of exhibits) {
        const v = e.visual;
        const tg = e.targets;
        v.scale = damp(v.scale, tg.scale, 7, dt);
        v.emissive = damp(v.emissive, tg.emissive, 7, dt);
        v.ringOpacity = damp(v.ringOpacity, tg.ringOpacity, 9, dt);
        v.ringScale = damp(v.ringScale, tg.ringScale, 7, dt);
        v.spinBoost = damp(v.spinBoost, tg.spinBoost, 4, dt);

        e.sculpture.scale.setScalar(v.scale);
        e.coreMaterial.emissiveIntensity = v.emissive;
        e.focusRing.material.opacity = v.ringOpacity;
        e.focusRing.scale.setScalar(v.ringScale + Math.sin(t * 3 + e.phase) * 0.015 * v.ringOpacity);
        e.focusRing.visible = v.ringOpacity > 0.01;

        const spin = e.data.composition.spinSpeed * v.spinBoost;
        e.core.rotation.y += spinDelta(dt, spin, 1, motion);
        e.core.rotation.x = Math.sin(t * 0.35 + e.phase) * 0.14 * motion;
        e.orbit.rotation.y -= spinDelta(dt, spin, 0.65, motion);
        e.shards.rotation.y += spinDelta(dt, spin, 0.4, motion);
        e.sculpture.position.y =
          e.data.layout.exhibitHeight + bobOffset(t, e.phase, e.data.composition.bobAmplitude, motion);
        e.accentRing.material.emissiveIntensity = pulse(t, e.phase, 1.6, 0.25, motion);
        e.glow.material.opacity = 0.26 + v.ringOpacity * 0.3;
      }
    },
  };
}
