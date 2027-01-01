import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { pcrYield, pcrCyclesNeeded, pcrEfficiencyFromFold } from '../src/core/pcrAmplificationYield.js';
test('pcrAmplificationYield', () => {
approx(pcrYield(100,0.9,30),2.3047e10,5e7);
approx(pcrCyclesNeeded(100,1e9,1),24,0);
approx(pcrEfficiencyFromFold(100,102400,10),1,1e-9);
});
