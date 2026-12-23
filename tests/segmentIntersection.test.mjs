import test from 'node:test'; import assert from 'node:assert/strict';
import {segmentsIntersect} from '../src/core/segmentIntersection.js';
test('segmentIntersection',()=>{assert.equal(segmentsIntersect({x:0,y:0},{x:2,y:2},{x:0,y:2},{x:2,y:0}),true);
assert.equal(segmentsIntersect({x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}),false);
assert.equal(segmentsIntersect({x:0,y:0},{x:2,y:0},{x:1,y:0},{x:3,y:0}),true);});
