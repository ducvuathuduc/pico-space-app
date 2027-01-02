import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { daugirdasKtV, ureaReductionRatio } from '../src/core/dialysisKtV.js';
test('dialysisKtV', () => {
approx(daugirdasKtV(0.35,4,2,70),1.2249896104876745,1e-9);
approx(ureaReductionRatio(100,35),0.65,1e-9);
});
