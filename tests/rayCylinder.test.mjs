import test from 'node:test'; import assert from 'node:assert/strict';
import { rayCylinder } from '../src/core/rayCylinder.js';
test('rayCylinder hits, misses and respects finite height', () => {
  const hit = rayCylinder([0, 0, -5], [0, 0, 2], [0, 0, 0], 1, 2);
  assert.equal(hit.t, 4); assert.deepEqual(hit.point, [0, 0, -1]);
  assert.deepEqual(hit.normal, [0, 0, -1]);
  assert.equal(rayCylinder([3, 0, -5], [0, 0, 1], [0, 0, 0], 1, 2), null);
  assert.equal(rayCylinder([0, 5, -5], [0, 0, 1], [0, 0, 0], 1, 2), null);
  assert.equal(rayCylinder([0, 0, 0], [0, 0, 1], [0, 0, 0], 1, 2).t, 1);
  assert.equal(rayCylinder([0, 0, -5], [0, 1, 0], [0, 0, 0], 1, 2), null);
});
