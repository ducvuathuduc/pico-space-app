import test from 'node:test'; import assert from 'node:assert/strict';
import { aabbOverlap, aabbIntersectionVolume, aabbFromCenterSize } from '../src/core/aabbOverlap.js';
test('aabbOverlap detects intersecting pedestals, touching faces do not count', () => {
  const a = aabbFromCenterSize([0,0.5,0],[1,1,1]);
  const b = aabbFromCenterSize([0.5,0.5,0],[1,1,1]);
  const c = aabbFromCenterSize([1,0.5,0],[1,1,1]); // faces touch at x=0.5
  const d = aabbFromCenterSize([3,0.5,0],[1,1,1]);
  assert.equal(aabbOverlap(a,b), true);
  assert.equal(aabbOverlap(a,c), false);
  assert.equal(aabbOverlap(a,d), false);
  assert.ok(Math.abs(aabbIntersectionVolume(a,b)-0.5)<1e-9);
  assert.equal(aabbIntersectionVolume(a,d), 0);
});
