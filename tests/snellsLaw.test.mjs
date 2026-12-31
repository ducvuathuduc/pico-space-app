import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { refractedAngleDeg, criticalAngleDeg, isTotalInternalReflection } from '../src/core/snellsLaw.js';
test('snellsLaw', () => {
approx(refractedAngleDeg(1,1.5,45),28.13,0.01);
approx(criticalAngleDeg(1.5,1),41.81,0.01);
assert.equal(isTotalInternalReflection(1.5,1,50),true);
assert.equal(isTotalInternalReflection(1.5,1,30),false);
assert.throws(()=>refractedAngleDeg(1.5,1,60),RangeError);
});
