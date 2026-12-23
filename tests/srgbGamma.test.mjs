import test from 'node:test'; import assert from 'node:assert/strict';
import {srgbToLinear,linearToSrgb,gammaCorrect} from '../src/core/srgbGamma.js';
test('srgbGamma',()=>{assert.equal(srgbToLinear(0),0);assert.equal(srgbToLinear(1),1);
assert.ok(Math.abs(linearToSrgb(srgbToLinear(0.5))-0.5)<1e-9);
assert.equal(gammaCorrect(1),1);});
