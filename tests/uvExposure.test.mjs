import test from 'node:test'; import assert from 'node:assert/strict';
import { erythemalWm2, minutesToSed, uvCategory } from '../src/core/uvExposure.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('uvExposure', () => {
approx(erythemalWm2(8),0.2);
approx(minutesToSed(10,1),100/0.25/60,1e-9); // 6.67 min per SED at UVI 10
assert.equal(uvCategory(2),'low');
assert.equal(uvCategory(9),'very-high');
assert.throws(()=>minutesToSed(0),RangeError);
});
