import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { stressIntensityK, criticalCrackSize } from '../src/core/fractureStressIntensity.js';
test('fractureStressIntensity', () => {
approx(stressIntensityK(1,100,0.01),17.72453850905516,1e-9);
approx(criticalCrackSize(stressIntensityK(1,100,0.01),1,100),0.01,1e-9);
});
