import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { brevityPenalty, bleuScore } from '../src/core/bleuScore.js';
test('bleuScore', () => {
approx(brevityPenalty(10,12),0.8187307530779819,1e-9);
approx(bleuScore([0.8,0.6],12,12),0.6928203230275509,1e-9);
});
