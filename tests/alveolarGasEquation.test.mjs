import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { alveolarO2, aaGradient } from '../src/core/alveolarGasEquation.js';
test('alveolarGasEquation', () => {
approx(alveolarO2(0.21,760,47,40),99.72999999999999,1e-9);
approx(aaGradient(100,90),10,1e-9);
});
