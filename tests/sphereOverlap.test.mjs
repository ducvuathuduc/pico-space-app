import test from 'node:test'; import assert from 'node:assert/strict';
import {spheresIntersect,sphereOverlapVolume,sphereVolume} from '../src/core/sphereOverlap.js';
test('sphereOverlap',()=>{const a={x:0,y:0,z:0,r:1},b={x:1,y:0,z:0,r:1};
assert.ok(spheresIntersect(a,b));assert.ok(!spheresIntersect(a,{x:3,y:0,z:0,r:1}));
assert.ok(Math.abs(sphereOverlapVolume(a,b)-1.3089969)<1e-6);
assert.equal(sphereOverlapVolume(a,{x:5,y:0,z:0,r:1}),0);
assert.ok(Math.abs(sphereOverlapVolume(a,{x:0,y:0,z:0,r:0.5})-sphereVolume(0.5))<1e-12);});
