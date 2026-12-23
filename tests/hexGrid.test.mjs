import test from 'node:test'; import assert from 'node:assert/strict';
import {axialToPixel,axialDistance,axialNeighbors,axialRound} from '../src/core/hexGrid.js';
test('hexGrid',()=>{assert.deepEqual(axialToPixel(0,0,2),{x:0,y:0});
assert.equal(axialDistance({q:0,r:0},{q:2,r:-1}),2);
assert.equal(axialNeighbors(0,0).length,6);assert.deepEqual(axialRound(0.6,0.2),{q:1,r:0});});
