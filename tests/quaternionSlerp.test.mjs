import test from 'node:test'; import assert from 'node:assert/strict';
import {normalizeQuat,multiplyQuat,slerpQuat,quatFromAxisAngle} from '../src/core/quaternionSlerp.js';
test('quaternionSlerp',()=>{const id={x:0,y:0,z:0,w:1};
const yaw90=quatFromAxisAngle({x:0,y:1,z:0},Math.PI/2);
const half=slerpQuat(id,yaw90,0.5);
assert.ok(Math.abs(half.y-Math.sin(Math.PI/8))<1e-9);
assert.ok(Math.abs(half.w-Math.cos(Math.PI/8))<1e-9);
assert.deepEqual(multiplyQuat(id,yaw90),yaw90);
assert.ok(Math.abs(normalizeQuat({x:0,y:0,z:0,w:2}).w-1)<1e-12);});
