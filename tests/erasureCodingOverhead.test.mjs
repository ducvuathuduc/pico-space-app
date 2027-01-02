import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { erasureOverhead, erasureStorageFactor, erasureToleratedLosses } from '../src/core/erasureCodingOverhead.js';
test('erasureCodingOverhead', () => {
approx(erasureOverhead(10,4),0.4,1e-9);
approx(erasureStorageFactor(10,4),1.4,1e-9);
approx(erasureToleratedLosses(10,4),4,1e-9);
});
