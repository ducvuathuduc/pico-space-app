import test from 'node:test'; import assert from 'node:assert/strict';
import { wetBulbStullC, wetBulbDepressionC } from '../src/core/wetBulbStull.js';
const approx=(a,b,e=0.5)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('wetBulbStull', () => {
// At saturation wet-bulb equals dry-bulb (approximation within ~0.5C).
approx(wetBulbStullC(30,100),30,0.6);
// 30C / 50% RH wet-bulb is roughly 22C.
approx(wetBulbStullC(30,50),22.3,0.6);
assert.ok(wetBulbDepressionC(30,50)>wetBulbDepressionC(30,90));
assert.throws(()=>wetBulbStullC(30,0),RangeError);
});
