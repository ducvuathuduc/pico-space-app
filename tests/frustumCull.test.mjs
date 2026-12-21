import test from 'node:test'; import assert from 'node:assert/strict';
import { sphereFrustumState, sphereVisible, pointVisible } from '../src/core/frustumCull.js';
// Half-space x >= -1 (normal +x, d=1) and x <= 1 (normal -x, d=1).
const planes = [{nx:1,ny:0,nz:0,d:1},{nx:-1,ny:0,nz:0,d:1}];
test('frustumCull classifies spheres against planes', () => {
  assert.equal(sphereFrustumState({x:0,y:0,z:0}, 0.5, planes), 'inside');
  assert.equal(sphereFrustumState({x:0.9,y:0,z:0}, 0.5, planes), 'intersecting');
  assert.equal(sphereFrustumState({x:3,y:0,z:0}, 0.5, planes), 'outside');
  assert.equal(sphereVisible({x:1.4,y:0,z:0}, 0.5, planes), true);
  assert.equal(pointVisible({x:0,y:9,z:0}, planes), true);
  assert.equal(pointVisible({x:-2,y:0,z:0}, planes), false);
  assert.throws(() => sphereFrustumState({x:0,y:0,z:0}, -1, planes), RangeError);
});
