import test from 'node:test'; import assert from 'node:assert/strict';
import {rgbToLab,deltaE,isPerceptiblyDifferent} from '../src/core/deltaE.js';
test('deltaE',()=>{const white=rgbToLab(255,255,255);assert.ok(Math.abs(white.l-100)<0.1);assert.ok(Math.abs(white.a)<0.1);
assert.equal(deltaE({l:0,a:0,b:0},{l:3,a:4,b:0}),5);
assert.ok(!isPerceptiblyDifferent([255,255,255],[254,254,254]));
assert.ok(isPerceptiblyDifferent([255,0,0],[0,0,255]));});
