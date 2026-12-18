import test from 'node:test';import assert from 'node:assert/strict';
import {worldToMinimap,minimapHeading} from '../src/core/minimap.js';
test('centre, corners, clamp, heading wrap',()=>{
 assert.deepEqual(worldToMinimap(0,0),{px:100,py:100});
 assert.deepEqual(worldToMinimap(-10,-10),{px:0,py:0});
 assert.deepEqual(worldToMinimap(99,99),{px:200,py:200});
 assert.equal(minimapHeading(Math.PI),180);assert.equal(minimapHeading(-Math.PI/2),270);});
