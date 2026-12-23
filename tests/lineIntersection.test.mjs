import test from 'node:test'; import assert from 'node:assert/strict';
import {lineIntersection,linesParallel} from '../src/core/lineIntersection.js';
test('lineIntersection',()=>{assert.deepEqual(lineIntersection({x:0,y:0},{x:2,y:2},{x:0,y:2},{x:2,y:0}),{x:1,y:1});
assert.equal(lineIntersection({x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}),null);
assert.equal(linesParallel({x:0,y:0},{x:1,y:1},{x:0,y:1},{x:1,y:2}),true);});
