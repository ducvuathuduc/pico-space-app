import test from 'node:test';import assert from 'node:assert/strict';
import {vignetteStrength,vignetteRadius} from '../src/core/comfortVignette.js';
test('vignette ramps with speed and radius shrinks',()=>{
 assert.equal(vignetteStrength(0),0);assert.equal(vignetteStrength(0.5),0);
 assert.ok(vignetteStrength(1.75)>0.4&&vignetteStrength(1.75)<0.45);
 assert.equal(vignetteStrength(99),0.85);assert.equal(vignetteRadius(0),1);
 assert.ok(vignetteRadius(0.85)<0.54);assert.throws(()=>vignetteStrength(1,{startSpeed:2,maxSpeed:1}),RangeError);});
