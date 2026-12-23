import test from 'node:test'; import assert from 'node:assert/strict';
import {refractVector,criticalAngle} from '../src/core/refractionVector.js';
test('refractionVector',()=>{const r=refractVector({x:0,y:-1,z:0},{x:0,y:1,z:0},1/1.5);
assert.deepEqual(r,{x:0,y:-1,z:0});
assert.equal(refractVector({x:0.99,y:-0.141,z:0},{x:0,y:1,z:0},1.5),null);
assert.ok(Math.abs(criticalAngle(1.5,1)-0.7297)<0.001);});
