import test from 'node:test'; import assert from 'node:assert/strict';
import {lerp,bilinear,sampleHeatmap} from '../src/core/bilinearInterp.js';
test('bilinearInterp',()=>{assert.equal(lerp(0,10,0.25),2.5);
const g=[[0,10],[20,30]];assert.equal(bilinear(g,0.5,0.5),15);
assert.equal(bilinear(g,0,0),0);assert.equal(bilinear(g,5,5),30);
assert.equal(sampleHeatmap(g,0.5,0.5),15);});
