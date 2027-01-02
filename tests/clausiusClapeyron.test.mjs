import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { vaporPressureRatio, vaporPressureAt } from '../src/core/clausiusClapeyron.js';
test('clausiusClapeyron', () => {
approx(vaporPressureRatio(40700,373.15,353.15),0.4757182883297569,1e-9);
approx(vaporPressureAt(101325,40700,373.15,373.15),101325,1e-9);
});
