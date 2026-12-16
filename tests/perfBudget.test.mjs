import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGUE } from '../src/core/catalogueData.js';
import { estimateScene, estimateExhibit, trianglesFor, PERF_BUDGET } from '../src/core/perfBudget.js';

test('scene estimate stays inside the standalone-headset budget', () => {
  const est = estimateScene(CATALOGUE);
  assert.equal(est.withinBudget, true);
  assert.ok(est.drawCalls <= PERF_BUDGET.maxDrawCalls, `${est.drawCalls} draw calls`);
  assert.ok(est.triangles <= PERF_BUDGET.maxTriangles, `${est.triangles} triangles`);
  assert.ok(est.shadowCasters <= PERF_BUDGET.maxShadowCasters);
  // Recorded estimate (geometry math from GEOMETRY_SEGMENTS, not a GPU
  // measurement): if this moves, update docs/ARCHITECTURE.md in the same change.
  assert.equal(est.drawCalls, 82);
  assert.equal(est.triangles, 53072);
});

test('per-exhibit cost: 11 draw calls each (instancing collapses repeats)', () => {
  for (const e of CATALOGUE.exhibits) {
    const est = estimateExhibit(e);
    assert.equal(est.drawCalls, 11, e.id);
    assert.ok(est.triangles > 4000, `${e.id} is a composite, not a primitive`);
  }
});

test('triangle formulas match segment math', () => {
  assert.equal(trianglesFor('torusKnot'), 180 * 28 * 2);
  assert.equal(trianglesFor('icosahedron'), 20);
  assert.equal(trianglesFor('halo'), 72 * 10 * 2);
  assert.throws(() => trianglesFor('teapot'));
});

test('adding exhibits scales linearly and would eventually break the budget', () => {
  const big = JSON.parse(JSON.stringify(CATALOGUE));
  big.exhibits = Array.from({ length: 30 }, (_, i) => ({
    ...big.exhibits[i % 6],
    id: `ex-${i}`,
  }));
  const est = estimateScene(big);
  assert.equal(est.drawCalls, 16 + 30 * 11);
  assert.equal(est.withinBudget, false, 'budget gate actually trips');
});
