import test from 'node:test'; import assert from 'node:assert/strict';
import { decimalToDms, dmsToDecimal } from '../src/core/decimalDegreesDms.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('decimalDegreesDms', () => {
assert.deepEqual(decimalToDms(10.5,true),{degrees:10,minutes:30,seconds:0,hemisphere:'N'});
assert.deepEqual(decimalToDms(-0.25,false),{degrees:0,minutes:15,seconds:0,hemisphere:'W'});
approx(dmsToDecimal(decimalToDms(106.660172,false)),106.660172,1e-6);
approx(dmsToDecimal({degrees:10,minutes:30,seconds:0,hemisphere:'S'}),-10.5);
});
