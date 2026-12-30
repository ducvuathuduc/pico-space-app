import test from 'node:test'; import assert from 'node:assert/strict';
import { bondPrice, macaulayDuration, modifiedDuration } from '../src/core/bondDuration.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('bondDuration', () => {
// Par bond when coupon = yield.
approx(bondPrice(1000,0.05,0.05,10),1000,1e-6);
// Zero-coupon duration equals maturity.
approx(macaulayDuration(1000,0,0.05,10),10,1e-9);
assert.ok(macaulayDuration(1000,0.05,0.05,10)<10);
approx(modifiedDuration(1000,0,0.05,10),10/1.05,1e-9);
});
