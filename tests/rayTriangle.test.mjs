import test from 'node:test'; import assert from 'node:assert/strict';
import {rayTriangle} from '../src/core/rayTriangle.js';
test('rayTriangle',()=>{const hit=rayTriangle({x:0.25,y:0.25,z:1},{x:0,y:0,z:-1},
{x:0,y:0,z:0},{x:1,y:0,z:0},{x:0,y:1,z:0});
assert.equal(hit.t,1);assert.equal(hit.u,0.25);assert.equal(hit.v,0.25);
assert.equal(rayTriangle({x:2,y:2,z:1},{x:0,y:0,z:-1},{x:0,y:0,z:0},{x:1,y:0,z:0},{x:0,y:1,z:0}),null);});
