import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { biotNumber, fourierNumber, lumpedCapacitanceValid } from '../src/core/biotFourierNumbers.js';
test('biotFourierNumbers', () => {
approx(biotNumber(10,0.01,200),0.0005,1e-9);
approx(fourierNumber(1e-5,100,0.01),10,1e-9);
approx(lumpedCapacitanceValid(10,0.01,200),1,1e-9);
});
