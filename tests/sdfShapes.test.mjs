import test from 'node:test'; import assert from 'node:assert/strict';
import {sdfCircle,sdfBox,sdfUnion,sdfIntersect,sdfSubtract} from '../src/core/sdfShapes.js';
test('sdfShapes',()=>{assert.equal(sdfCircle({x:0,y:0},2),-2);
assert.equal(sdfCircle({x:3,y:0},2),1);
assert.equal(sdfBox({x:0,y:0},{x:1,y:1}),-1);
assert.equal(sdfBox({x:2,y:0},{x:1,y:1}),1);
assert.equal(sdfUnion(-1,2),-1);assert.equal(sdfIntersect(-1,2),2);assert.equal(sdfSubtract(1,-2),2);});
