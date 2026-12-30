import test from 'node:test'; import assert from 'node:assert/strict';
import { blackScholes, normalCdfApprox } from '../src/core/blackScholes.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('blackScholes', () => {
approx(normalCdfApprox(0),0.5,1e-6);
approx(normalCdfApprox(1.96),0.975,0.001);
// Textbook case S=K=100,T=1,r=5%,vol=20%: call ~10.45, put ~5.57.
const {call,put}=blackScholes(100,100,1,0.05,0.2);
approx(call,10.45,0.05); approx(put,5.57,0.05);
// Put-call parity: C-P = S - K e^{-rT}.
approx(call-put,100-100*Math.exp(-0.05),1e-6);
});
