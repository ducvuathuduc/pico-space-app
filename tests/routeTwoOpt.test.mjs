import test from 'node:test'; import assert from 'node:assert/strict';
import { pathLength, twoOptRoute } from '../src/core/routeTwoOpt.js';
test('twoOptRoute uncrosses a bow-tie tour keeping the start', () => {
  const points = [[0, 0], [2, 2], [0, 2], [2, 0]];
  const before = pathLength(points, [0, 1, 2, 3]);
  const { order, length } = twoOptRoute(points);
  assert.equal(order[0], 0);
  assert.deepEqual([...order].sort(), [0, 1, 2, 3]);
  assert.ok(length < before);
  assert.ok(Math.abs(length - 6) < 1e-9);
});
