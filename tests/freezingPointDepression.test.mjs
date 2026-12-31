import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { depressionC, solutionFreezingPointC, molalityForDepression } from '../src/core/freezingPointDepression.js';
test('freezingPointDepression', () => {
// 1 molal NaCl (i=2) freezes near -3.72 C.
approx(depressionC(1,2),3.72,1e-12);
approx(solutionFreezingPointC(1,2),-3.72,1e-12);
approx(molalityForDepression(3.72,2),1,1e-12);
});
