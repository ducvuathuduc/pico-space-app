import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { remainingFraction, ageFromFraction } from '../src/core/carbonDatingAge.js';
test('carbonDatingAge', () => {
approx(remainingFraction(5730),0.5,1e-12);
approx(ageFromFraction(0.25),11460,1e-9);
approx(ageFromFraction(remainingFraction(20000)),20000,1e-9);
assert.throws(()=>ageFromFraction(0),RangeError);
});
