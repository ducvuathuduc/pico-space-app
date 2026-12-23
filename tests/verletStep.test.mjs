import test from 'node:test'; import assert from 'node:assert/strict';
import {verletStep,verletVelocity} from '../src/core/verletStep.js';
test('verletStep',()=>{const next=verletStep({x:1,y:0,z:0},{x:0,y:0,z:0},{x:0,y:-10,z:0},0.1);
assert.equal(next.x,2);assert.ok(Math.abs(next.y+0.1)<1e-12);
assert.deepEqual(verletVelocity({x:2,y:0,z:0},{x:1,y:0,z:0},0.5),{x:2,y:0,z:0});});
