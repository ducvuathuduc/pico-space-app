import test from 'node:test'; import assert from 'node:assert/strict';
import { quatAngleBetween, quatSlerp } from '../src/core/quaternionAngle.js';
test('quaternion angle/slerp handle identity, 90deg yaw and double cover', () => {
  const id=[0,0,0,1], yaw90=[0,Math.SQRT1_2,0,Math.SQRT1_2];
  assert.ok(Math.abs(quatAngleBetween(id,id))<1e-9);
  assert.ok(Math.abs(quatAngleBetween(id,yaw90)-Math.PI/2)<1e-9);
  assert.ok(Math.abs(quatAngleBetween(yaw90,yaw90.map(v=>-v)))<1e-6);
  const half=quatSlerp(id,yaw90,0.5);
  assert.ok(Math.abs(quatAngleBetween(id,half)-Math.PI/4)<1e-6);
  assert.throws(()=>quatAngleBetween([0,0,0,0],id), RangeError);
});
