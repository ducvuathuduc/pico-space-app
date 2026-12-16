// Performance budget model (pure, Node-testable).
//
// Segment counts live here — not buried in the scene builders — so the
// triangle/draw-call estimate below is computed from the same numbers the
// renderer actually uses, and a test fails if a future change blows the
// budget. Estimates are geometry math, not GPU measurements; the docs say so.
//
// Budget rationale (standalone headset, 72–90 Hz, stereo): keep the whole
// room under ~110 draw calls and ~90k triangles so vertex work is trivial
// and fill-rate (the real mobile cost) is spent on shading quality instead.

export const GEOMETRY_SEGMENTS = Object.freeze({
  torusKnot: { tubular: 180, radial: 28 },
  torus: { tubular: 96, radial: 32 },
  cone: { radial: 64 },
  icosahedron: { detail: 0 },
  octahedron: { detail: 0 },
  dodecahedron: { detail: 0 },
  halo: { tubular: 72, radial: 10 },
  innerCore: { detail: 1 },
  satellite: { detail: 0 },
  shard: { radial: 4 },
  pedestalBase: { radial: 48 },
  pedestalColumn: { radial: 48 },
  pedestalCap: { radial: 48 },
  accentRing: { tubular: 64, radial: 8 },
  focusRing: { tubular: 72, radial: 6 },
  glowDisc: { radial: 48 },
  floor: { radial: 96 },
  wall: { radial: 96 },
  column: { radial: 20 },
  lightStrip: {},
  ceilingRing: { tubular: 128, radial: 12 },
  panel: {},
});

// Triangle counts per primitive, from the segment counts above.
// Polyhedra detail 0: icosa 20, octa 8, dodeca 36 (12 pentagons fan-triangulated).
const TRIS = {
  torusKnot: (s) => s.tubular * s.radial * 2,
  torus: (s) => s.tubular * s.radial * 2,
  cone: (s) => s.radial * 2, // side + base fan
  icosahedron: () => 20,
  octahedron: () => 8,
  dodecahedron: () => 36,
  halo: (s) => s.tubular * s.radial * 2,
  innerCore: () => 80, // icosahedron detail 1
  satellite: () => 20,
  shard: () => 8, // 4-sided cone: 4 side + 4 base
  pedestalBase: (s) => s.radial * 4,
  pedestalColumn: (s) => s.radial * 4,
  pedestalCap: (s) => s.radial * 4,
  accentRing: (s) => s.tubular * s.radial * 2,
  focusRing: (s) => s.tubular * s.radial * 2,
  glowDisc: (s) => s.radial,
  floor: (s) => s.radial,
  wall: (s) => s.radial * 2,
  column: (s) => s.radial * 4,
  lightStrip: () => 12,
  ceilingRing: (s) => s.tubular * s.radial * 2,
  panel: () => 2,
};

export function trianglesFor(part) {
  const fn = TRIS[part];
  if (!fn) throw new Error(`unknown part: ${part}`);
  return fn(GEOMETRY_SEGMENTS[part] ?? {});
}

// Fixed environment draw calls (instancing collapses repeats to one call):
// floor, wall, ceiling disc, 3 ceiling rings, columns (instanced),
// column caps (instanced), wall light strips (instanced), wall panels
// (instanced), dust points, info panel (frame + screen), 2 controller
// rays, 2 ray reticles.
export const ENVIRONMENT = Object.freeze({
  drawCalls: 16,
  columns: 8,
  lightStrips: 16,
  particles: 900,
  triangles:
    trianglesFor('floor') +
    trianglesFor('wall') +
    trianglesFor('floor') + // ceiling disc reuses floor tessellation
    trianglesFor('ceilingRing') * 3 +
    trianglesFor('column') * 8 * 2 + // columns + caps
    trianglesFor('lightStrip') * 16 +
    trianglesFor('panel') * 18, // wall panels (instanced) + info panel
});

/**
 * Estimate one exhibit's cost from its catalogue entry. Draw calls:
 * core, inner core, halo, satellites (1 instanced), shards (1 instanced),
 * focus ring, pedestal base/column/cap, accent ring, glow disc = 11.
 */
export function estimateExhibit(exhibit) {
  const c = exhibit.composition;
  const triangles =
    trianglesFor(exhibit.geometry) +
    trianglesFor('innerCore') +
    trianglesFor('halo') +
    trianglesFor('satellite') * c.satellites +
    trianglesFor('shard') * c.shards +
    trianglesFor('focusRing') +
    trianglesFor('pedestalBase') +
    trianglesFor('pedestalColumn') +
    trianglesFor('pedestalCap') +
    trianglesFor('accentRing') +
    trianglesFor('glowDisc');
  return { id: exhibit.id, drawCalls: 11, triangles };
}

export const PERF_BUDGET = Object.freeze({
  maxDrawCalls: 110,
  maxTriangles: 90000,
  // Shadow pass re-draws casters only (exhibit cores + pedestals).
  maxShadowCasters: 30,
  targetFrameMs90Hz: 11.1,
});

export function estimateScene(catalogue) {
  const perExhibit = catalogue.exhibits.map(estimateExhibit);
  const drawCalls = ENVIRONMENT.drawCalls + perExhibit.reduce((a, e) => a + e.drawCalls, 0);
  const triangles = ENVIRONMENT.triangles + perExhibit.reduce((a, e) => a + e.triangles, 0);
  const shadowCasters = catalogue.exhibits.length * 4; // core + 3 pedestal parts
  return {
    perExhibit,
    environment: { drawCalls: ENVIRONMENT.drawCalls, triangles: ENVIRONMENT.triangles },
    drawCalls,
    triangles,
    shadowCasters,
    particles: ENVIRONMENT.particles,
    withinBudget:
      drawCalls <= PERF_BUDGET.maxDrawCalls &&
      triangles <= PERF_BUDGET.maxTriangles &&
      shadowCasters <= PERF_BUDGET.maxShadowCasters,
  };
}
