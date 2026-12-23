import test from 'node:test'; import assert from 'node:assert/strict';
import {tetraVolume,tetraCentroid} from '../src/core/tetrahedron.js';
test('tetrahedron',()=>{const a={x:0,y:0,z:0},b={x:1,y:0,z:0},c={x:0,y:1,z:0},d={x:0,y:0,z:1};
assert.ok(Math.abs(tetraVolume(a,b,c,d)-1/6)<1e-12);
assert.deepEqual(tetraCentroid(a,b,c,d),{x:0.25,y:0.25,z:0.25});});
