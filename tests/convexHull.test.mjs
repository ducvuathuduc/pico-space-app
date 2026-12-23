import test from 'node:test'; import assert from 'node:assert/strict';
import {convexHull,hullArea} from '../src/core/convexHull.js';
test('convexHull',()=>{const pts=[{x:0,y:0},{x:2,y:0},{x:2,y:2},{x:0,y:2},{x:1,y:1}];
assert.equal(convexHull(pts).length,4);assert.equal(hullArea(pts),4);});
