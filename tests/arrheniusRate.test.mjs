import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { rateConstant, rateRatio } from '../src/core/arrheniusRate.js';
test('arrheniusRate', () => {
approx(rateConstant(1e13,0,300),1e13,1);
// Ea 50 kJ/mol, 300 K -> 310 K roughly doubles the rate.
approx(rateRatio(50000,300,310),1.91,0.01);
approx(rateRatio(50000,300,300),1,1e-12);
});
