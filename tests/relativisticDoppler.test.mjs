import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { dopplerObservedFreq, redshiftFromBeta, betaFromRedshift } from '../src/core/relativisticDoppler.js';
test('relativisticDoppler', () => {
approx(dopplerObservedFreq(100,0.6),50.0,1e-9);
approx(redshiftFromBeta(0.6),1,1e-9);
approx(betaFromRedshift(1),0.6,1e-9);
});
