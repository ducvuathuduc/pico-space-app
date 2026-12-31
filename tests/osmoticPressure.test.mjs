import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { osmoticPressureAtm, osmoticPressureKpa } from '../src/core/osmoticPressure.js';
test('osmoticPressure', () => {
approx(osmoticPressureAtm(0.1,298),2.445,0.001);
// 0.9% saline ~0.154 M NaCl, i=2 -> about 7.5 atm, near blood plasma.
approx(osmoticPressureAtm(0.154,310,2),7.83,0.05);
approx(osmoticPressureKpa(0.1,298),247.7,0.5);
});
