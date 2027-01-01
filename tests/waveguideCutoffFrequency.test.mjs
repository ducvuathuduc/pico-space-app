import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { te10CutoffHz, cutoffWavelengthM, guideWavelengthM } from '../src/core/waveguideCutoffFrequency.js';
test('waveguideCutoffFrequency', () => {
approx(te10CutoffHz(0.02286),6.557e9,2e6);
approx(cutoffWavelengthM(0.02286),0.04572,1e-9);
approx(guideWavelengthM(10e9,0.02286),0.03970,2e-4);
});
