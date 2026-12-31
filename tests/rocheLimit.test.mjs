import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { rigidRocheLimit, fluidRocheLimit, insideRocheLimit } from '../src/core/rocheLimit.js';
test('rocheLimit', () => {
approx(rigidRocheLimit(1,1,1),1.26,1e-12);
approx(fluidRocheLimit(1,1,1),2.44,1e-12);
// Denser satellite (8x) halves the limit.
approx(fluidRocheLimit(1,1,8),1.22,1e-12);
assert.equal(insideRocheLimit(2,1,1,1),true);
});
