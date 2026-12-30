import test from 'node:test'; import assert from 'node:assert/strict';
import { hllAlpha, hllEstimate, hllStdError } from '../src/core/hyperLogLogEstimate.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('hyperLogLogEstimate', () => {
approx(hllAlpha(16),0.673,1e-12);
approx(hllStdError(1024),0.0325,1e-9);
// All registers = 5 with m=64: est = alpha*64^2/(64*2^-5)=alpha*2048.
approx(hllEstimate(new Array(64).fill(5)),0.709*2048,1);
// Empty sketch estimates 0 via linear counting limit m*ln(1)=0.
approx(hllEstimate(new Array(64).fill(0)),0,1e-9);
});
