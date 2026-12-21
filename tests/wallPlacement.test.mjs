import test from 'node:test'; import assert from 'node:assert/strict';
import { placeOnWall, fitsOnWall } from '../src/core/wallPlacement.js';
test('wallPlacement offsets along normal and faces into the room', () => {
  const north=placeOnWall([0,1.6,-3],[0,0,1],0.05);
  assert.deepEqual(north.position,[0,1.6,-2.95]); assert.equal(north.yawDeg,0);
  const east=placeOnWall([3,1.6,0],[-2,0,0],0.1);
  assert.ok(Math.abs(east.position[0]-2.9)<1e-9); assert.equal(east.yawDeg,270);
  assert.equal(fitsOnWall(2,3),true); assert.equal(fitsOnWall(2.8,3),false);
  assert.throws(()=>placeOnWall([0,1,0],[0,1,0]),RangeError);
});
