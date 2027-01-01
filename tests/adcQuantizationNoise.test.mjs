import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { adcLsbV, quantizationNoiseRmsV, idealAdcSnrDb, enobFromSnrDb } from '../src/core/adcQuantizationNoise.js';
test('adcQuantizationNoise', () => {
approx(adcLsbV(3.3,12),8.05664e-4,1e-9);
approx(quantizationNoiseRmsV(3.3,12),2.326e-4,1e-7);
approx(idealAdcSnrDb(12),74.0,1e-9);
approx(enobFromSnrDb(74),12,1e-9);
});
