import test from 'node:test'; import assert from 'node:assert/strict';
import { barycentric, interpolateBarycentric } from '../src/core/barycentricTriangle.js';
test('barycentric weights sum to one and flag outside points', () => {
  const r = barycentric([1, 1], [0, 0], [4, 0], [0, 4]);
  assert.deepEqual(r.weights, [0.5, 0.25, 0.25]); assert.equal(r.inside, true);
  assert.equal(interpolateBarycentric(r.weights, [0, 8, 4]), 3);
  assert.equal(barycentric([3, 3], [0, 0], [4, 0], [0, 4]).inside, false);
  assert.deepEqual(barycentric([4, 0], [0, 0], [4, 0], [0, 4]).weights, [0, 1, 0]);
  assert.equal(barycentric([0, 0], [0, 0], [1, 1], [2, 2]), null);
});
