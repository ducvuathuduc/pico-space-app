import test from 'node:test'; import assert from 'node:assert/strict';
import { carnotCopRefrigeration, carnotCopHeatPump, copToEer, eerToCop } from '../src/core/refrigerationCop.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('refrigerationCop', () => {
approx(carnotCopRefrigeration(270,300),9);
approx(carnotCopHeatPump(270,300),10);
approx(eerToCop(copToEer(3.5)),3.5);
approx(copToEer(1),3.412141633,1e-9);
assert.throws(()=>carnotCopRefrigeration(300,300),RangeError);
});
