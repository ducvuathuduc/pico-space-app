import test from 'node:test'; import assert from 'node:assert/strict';
import { npvAtRate, internalRateReturn } from '../src/core/internalRateReturn.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('internalRateReturn', () => {
// -1000 then 1100 in one period is exactly 10%.
approx(internalRateReturn([-1000,1100]),0.1,1e-8);
// -1000, 0, 1210 is 10% compounded over two periods.
approx(internalRateReturn([-1000,0,1210]),0.1,1e-8);
approx(npvAtRate([-1000,1100],0.1),0,1e-9);
assert.throws(()=>internalRateReturn([100,100]),RangeError);
});
