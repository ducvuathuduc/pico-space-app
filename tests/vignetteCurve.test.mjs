import test from 'node:test'; import assert from 'node:assert/strict';
import{vignetteStrength}from'../src/core/vignetteCurve.js';
test('vignetteCurve',()=>{assert.equal(vignetteStrength(0),0);assert.equal(vignetteStrength(6),1);assert.equal(vignetteStrength(-1.5),0.5);});
