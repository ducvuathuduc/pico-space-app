import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { eyringRate, eyringDeltaG } from '../src/core/eyringRateEquation.js';
test('eyringRateEquation', () => {
approx(eyringRate(75000,298.15),0.45064083417317,1e-9);
approx(eyringDeltaG(eyringRate(75000,298.15),298.15),75000,1e-9);
});
