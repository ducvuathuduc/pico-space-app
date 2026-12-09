// PicoSpace Gallery — exhibit catalogue (pure data, no DOM / no Three.js import,
// so it can be unit-tested in plain Node).
// The six objects are procedurally generated in main.js from these entries.
// They are placeholders for future Tripo-generated 3D assets — no Tripo
// asset is claimed here, and no external model file is bundled.
export const EXHIBITS = [
  {
    id: 'torus-knot',
    title: 'Torus Knot',
    description: 'A continuous knotted tube. Select it in VR or with the mouse to highlight it.',
    geometry: 'torusKnot',
    color: '#38bdf8',
  },
  {
    id: 'icosahedron',
    title: 'Icosahedron',
    description: 'A 20-faced crystal. The simplest faceted form in the gallery.',
    geometry: 'icosahedron',
    color: '#a78bfa',
  },
  {
    id: 'octahedron',
    title: 'Octahedron',
    description: 'A double pyramid — eight triangular faces, sharp and light.',
    geometry: 'octahedron',
    color: '#34d399',
  },
  {
    id: 'dodecahedron',
    title: 'Dodecahedron',
    description: 'Twelve pentagonal faces. The heaviest-looking object in the room.',
    geometry: 'dodecahedron',
    color: '#fbbf24',
  },
  {
    id: 'cone',
    title: 'Cone',
    description: 'A single point rising from a circular base.',
    geometry: 'cone',
    color: '#f472b6',
  },
  {
    id: 'torus',
    title: 'Torus',
    description: 'A ring floating above its pedestal. Walk around it to see the hole.',
    geometry: 'torus',
    color: '#fb7185',
  },
];

export const ALLOWED_GEOMETRIES = new Set([
  'torusKnot',
  'icosahedron',
  'octahedron',
  'dodecahedron',
  'cone',
  'torus',
]);

export const EXHIBIT_COUNT = 6;
