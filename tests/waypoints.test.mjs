import test from 'node:test'; import assert from 'node:assert/strict';
import {ringRoute} from '../src/core/waypoints.js';
test('route picks shortest arc and wraps indices',()=>{
  assert.deepEqual(ringRoute(0,2,6).path,[0,1,2]);
  const r=ringRoute(0,5,6); assert.equal(r.direction,'counter-clockwise');
  assert.deepEqual(r.path,[0,5]); assert.equal(ringRoute(3,3,6).steps,0);
  assert.throws(()=>ringRoute(0,1,0));});
