import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { electricFieldVm, electricPotentialV, forceOnChargeN } from '../src/core/electricFieldPointCharge.js';
test('electricFieldPointCharge', () => {
approx(electricFieldVm(1e-6,0.1),898755,1);
approx(electricPotentialV(1e-6,0.1),89875.5,0.1);
approx(forceOnChargeN(2e-6,electricFieldVm(1e-6,0.1)),1.7975,0.001);
});
