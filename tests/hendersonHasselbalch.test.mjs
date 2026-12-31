import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { bufferPh, baseAcidRatioForPh, acidFraction } from '../src/core/hendersonHasselbalch.js';
test('hendersonHasselbalch', () => {
// Acetic acid pKa 4.76, equal buffer -> pH = pKa.
approx(bufferPh(4.76,0.1,0.1),4.76,1e-12);
approx(bufferPh(4.76,1,0.1),5.76,1e-12);
approx(baseAcidRatioForPh(4.76,5.76),10,1e-9);
approx(acidFraction(4.76,4.76),0.5,1e-12);
});
