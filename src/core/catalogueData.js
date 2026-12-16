// PicoSpace Gallery — shared exhibit catalogue (single source of truth).
//
// This data is platform-neutral on purpose: the WebXR prototype renders it
// with Three.js, `catalogue/exhibits.json` is generated from it verbatim
// (`npm run export:catalogue`), and the Unity port scaffold in `unity/`
// deserialises the same JSON into prefabs. The `spatialSdk` block names the
// ECS components each exhibit maps to in a future PICO Spatial SDK (Kotlin)
// port — it is a mapping spec, NOT imported SDK code. See
// PICO-SDK-RESEARCH.md for why no native SDK build exists in this repo yet.
//
// Pure data only: no DOM, no Three.js — unit-tested in plain Node.

export const CATALOGUE_SCHEMA_VERSION = 1;

export const ALLOWED_GEOMETRIES = [
  'torusKnot',
  'icosahedron',
  'octahedron',
  'dodecahedron',
  'cone',
  'torus',
];

// ECS components every exhibit entity carries in the Spatial SDK mapping.
// Kept as data so the validator (and a future Kotlin port) can check it.
export const REQUIRED_SPATIAL_COMPONENTS = [
  'Transform',
  'MeshRenderer',
  'ExhibitInteractable',
  'AccentLight',
];

const exhibit = (e) => ({
  layout: { pedestalHeight: 1.0, exhibitHeight: 1.72 },
  spatialSdk: {
    entity: 'ExhibitEntity',
    components: [...REQUIRED_SPATIAL_COMPONENTS],
  },
  ...e,
});

export const CATALOGUE = {
  schemaVersion: CATALOGUE_SCHEMA_VERSION,
  gallery: {
    id: 'picospace-gallery',
    title: 'PicoSpace Gallery',
    roomRadius: 6.5,
    ringRadius: 3.0,
    wallHeight: 4.2,
  },
  exhibits: [
    exhibit({
      id: 'torus-knot',
      title: 'Torus Knot',
      subtitle: 'Continuous topology',
      description:
        'A single tube knotted through itself with no beginning and no end, ' +
        'orbited by eight satellites on a tilted halo. Polished metal over a ' +
        'glowing core.',
      geometry: 'torusKnot',
      color: '#38bdf8',
      accent: '#7dd3fc',
      material: { roughness: 0.16, metalness: 0.9, clearcoat: 0.4, flatShading: false, envMapIntensity: 1.35 },
      composition: { haloRadius: 0.78, haloTilt: 0.42, satellites: 8, shards: 10, innerCoreScale: 0.34, spinSpeed: 0.45, bobAmplitude: 0.07 },
      unity: { prefab: 'Prefabs/Exhibits/TorusKnot', interactableId: 'torus-knot' },
    }),
    exhibit({
      id: 'icosahedron',
      title: 'Icosahedron',
      subtitle: 'Twenty-faced crystal',
      description:
        'Twenty triangular faces around a violet core. The shard crown above ' +
        'it is the same crystal, shattered and frozen mid-orbit.',
      geometry: 'icosahedron',
      color: '#a78bfa',
      accent: '#c4b5fd',
      material: { roughness: 0.12, metalness: 0.1, clearcoat: 1.0, flatShading: true, envMapIntensity: 1.4 },
      composition: { haloRadius: 0.74, haloTilt: -0.3, satellites: 6, shards: 14, innerCoreScale: 0.42, spinSpeed: 0.38, bobAmplitude: 0.09 },
      unity: { prefab: 'Prefabs/Exhibits/Icosahedron', interactableId: 'icosahedron' },
    }),
    exhibit({
      id: 'octahedron',
      title: 'Octahedron',
      subtitle: 'Double pyramid',
      description:
        'Eight faces, two points, one vertical axis. A counter-rotating halo ' +
        'keeps the sharpest form in the room in constant tension.',
      geometry: 'octahedron',
      color: '#34d399',
      accent: '#6ee7b7',
      material: { roughness: 0.14, metalness: 0.1, clearcoat: 1.0, flatShading: true, envMapIntensity: 1.4 },
      composition: { haloRadius: 0.72, haloTilt: 0.18, satellites: 6, shards: 8, innerCoreScale: 0.3, spinSpeed: 0.52, bobAmplitude: 0.08 },
      unity: { prefab: 'Prefabs/Exhibits/Octahedron', interactableId: 'octahedron' },
    }),
    exhibit({
      id: 'dodecahedron',
      title: 'Dodecahedron',
      subtitle: 'Twelve pentagons',
      description:
        'The heaviest-looking object in the room: brushed gold, a slow spin, ' +
        'and a dense satellite belt that sells its mass.',
      geometry: 'dodecahedron',
      color: '#fbbf24',
      accent: '#fcd34d',
      material: { roughness: 0.28, metalness: 0.65, clearcoat: 0.5, flatShading: true, envMapIntensity: 1.25 },
      composition: { haloRadius: 0.8, haloTilt: 0.55, satellites: 10, shards: 6, innerCoreScale: 0.36, spinSpeed: 0.3, bobAmplitude: 0.05 },
      unity: { prefab: 'Prefabs/Exhibits/Dodecahedron', interactableId: 'dodecahedron' },
    }),
    exhibit({
      id: 'cone',
      title: 'Cone',
      subtitle: 'A point, rising',
      description:
        'Satin ceramic drawn to a single point, ringed by shards that spiral ' +
        'upward like a frozen updraft.',
      geometry: 'cone',
      color: '#f472b6',
      accent: '#f9a8d4',
      material: { roughness: 0.38, metalness: 0.05, clearcoat: 0.7, flatShading: false, envMapIntensity: 1.15 },
      composition: { haloRadius: 0.68, haloTilt: 0.1, satellites: 5, shards: 16, innerCoreScale: 0.26, spinSpeed: 0.42, bobAmplitude: 0.1 },
      unity: { prefab: 'Prefabs/Exhibits/Cone', interactableId: 'cone' },
    }),
    exhibit({
      id: 'torus',
      title: 'Torus',
      subtitle: 'The ring',
      description:
        'A polished ring floating above its pedestal, threaded by a second, ' +
        'thinner halo. Walk around it to see through the hole.',
      geometry: 'torus',
      color: '#fb7185',
      accent: '#fda4af',
      material: { roughness: 0.2, metalness: 0.85, clearcoat: 0.4, flatShading: false, envMapIntensity: 1.35 },
      composition: { haloRadius: 0.82, haloTilt: 1.05, satellites: 8, shards: 8, innerCoreScale: 0.3, spinSpeed: 0.48, bobAmplitude: 0.08 },
      unity: { prefab: 'Prefabs/Exhibits/Torus', interactableId: 'torus' },
    }),
  ],
};

export const EXHIBITS = CATALOGUE.exhibits;
export const EXHIBIT_COUNT = EXHIBITS.length;
