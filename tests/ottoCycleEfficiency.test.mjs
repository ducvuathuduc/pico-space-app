import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { ottoEfficiency, compressionRatioFromOttoEfficiency } from '../src/core/ottoCycleEfficiency.js';
test('ottoCycleEfficiency', () => {
approx(ottoEfficiency(10),0.601893,1e-5);
approx(ottoEfficiency(8),0.56473,1e-4);
approx(compressionRatioFromOttoEfficiency(0.6018928294),10,0.01);
});
