import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { designSpeedMs, bankAngleDeg, designSpeedKmh } from '../src/core/bankedCurve.js';
test('bankedCurve', () => {
approx(designSpeedMs(100,15),16.21,0.01);
approx(bankAngleDeg(designSpeedMs(100,15),100),15,1e-9);
approx(designSpeedKmh(100,15),58.37,0.05);
});
