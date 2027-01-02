import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { deltaToWye, balancedWyeFromDelta } from '../src/core/deltaWyeTransform.js';
test('deltaWyeTransform', () => {
approx(deltaToWye(30,30,30)[0],10,1e-9);
approx(balancedWyeFromDelta(30),10,1e-9);
});
