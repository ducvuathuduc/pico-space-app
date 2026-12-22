import test from 'node:test'; import assert from 'node:assert/strict';
import { poissonDisk } from '../src/core/poissonDisk.js';
test('poissonDisk keeps spacing, bounds and seed determinism', () => {
  const pts = poissonDisk(10, 10, 2, 42);
  assert.ok(pts.length > 5);
  for (const [x, y] of pts) assert.ok(x >= 0 && x < 10 && y >= 0 && y < 10);
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++)
      assert.ok(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) >= 2 - 1e-9);
  assert.deepEqual(poissonDisk(10, 10, 2, 42), pts);
});
