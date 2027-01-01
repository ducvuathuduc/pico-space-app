import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { vanDerWaalsPressurePa, compressibilityFactor, GAS_CONSTANT } from '../src/core/vanDerWaalsPressure.js';
test('vanDerWaalsPressure', () => {
approx(vanDerWaalsPressurePa(1,300,0.001,0.364,4.267e-5),2.2415e6,8000);
approx(vanDerWaalsPressurePa(1,300,0.024,0,0),103930.8,1);
approx(compressibilityFactor(2.2415e6,0.001,1,300),0.8987,0.005);
});
