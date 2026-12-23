import test from 'node:test'; import assert from 'node:assert/strict';
import {polarPoint,ringLayout,arcSpacing} from '../src/core/polarLayout.js';
test('polarLayout',()=>{assert.deepEqual(polarPoint(2,0),{x:2,y:0});
const ring=ringLayout(4,1);assert.equal(ring.length,4);
assert.ok(Math.abs(ring[1].y-1)<1e-12);assert.ok(Math.abs(arcSpacing(1,4)-Math.PI/2)<1e-12);});
