import test from 'node:test'; import assert from 'node:assert/strict';
import {planeFromPointNormal,planeSignedDistance,planeClosestPoint} from '../src/core/planeGeometry.js';
test('planeGeometry',()=>{const pl=planeFromPointNormal({x:0,y:2,z:0},{x:0,y:5,z:0});
assert.equal(planeSignedDistance(pl,{x:9,y:5,z:9}),3);
assert.deepEqual(planeClosestPoint(pl,{x:1,y:5,z:3}),{x:1,y:2,z:3});});
