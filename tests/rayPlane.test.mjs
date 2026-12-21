import test from 'node:test'; import assert from 'node:assert/strict';
import { intersectRayPlane, floorHit } from '../src/core/rayPlane.js';
test('rayPlane finds floor landing and rejects parallel/behind rays', () => {
  const hit = floorHit([0,1.6,0],[0,-1,1]);
  assert.ok(Math.abs(hit.t-1.6)<1e-9); assert.deepEqual(hit.point,[0,0,1.6]);
  assert.equal(floorHit([0,1.6,0],[1,0,0]), null);
  assert.equal(floorHit([0,1.6,0],[0,1,0]), null);
  const wall = intersectRayPlane([0,1,0],[0,0,-1],[0,1,-3],[0,0,1]);
  assert.deepEqual(wall.point,[0,1,-3]);
});
