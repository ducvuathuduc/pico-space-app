import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { dacLsb, dacOutput, quantizationSnrDb } from '../src/core/dacResolutionLsb.js';
test('dacResolutionLsb', () => {
approx(dacLsb(5,10),0.0048828125,1e-9);
approx(dacOutput(512,5,10),2.5,1e-9);
approx(quantizationSnrDb(16),98.08,1e-9);
});
