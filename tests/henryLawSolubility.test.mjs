import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { henryConcentration, henryMoleFraction } from '../src/core/henryLawSolubility.js';
test('henryLawSolubility', () => {
approx(henryConcentration(0.034,0.0004),1.3600000000000002e-05,1e-9);
approx(henryMoleFraction(0.21,4.4e4),4.7727272727272725e-06,1e-9);
});
