import test from 'node:test'; import assert from 'node:assert/strict';
import { pointSegmentDistance } from '../src/core/pointSegmentDistance.js';
test('pointSegmentDistance projects and clamps to endpoints', () => {
  const mid = pointSegmentDistance([1, 3, 0], [0, 0, 0], [2, 0, 0]);
  assert.equal(mid.distance, 3); assert.equal(mid.t, 0.5);
  assert.deepEqual(mid.closest, [1, 0, 0]);
  const end = pointSegmentDistance([5, 0, 0], [0, 0, 0], [2, 0, 0]);
  assert.equal(end.t, 1); assert.equal(end.distance, 3);
  const deg = pointSegmentDistance([0, 4, 0], [0, 0, 0], [0, 0, 0]);
  assert.equal(deg.distance, 4); assert.equal(deg.t, 0);
});
