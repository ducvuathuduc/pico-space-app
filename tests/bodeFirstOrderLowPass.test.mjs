import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { lowPassMagnitude, lowPassMagnitudeDb, lowPassPhaseDeg } from '../src/core/bodeFirstOrderLowPass.js';
test('bodeFirstOrderLowPass', () => {
approx(lowPassMagnitude(1000,1000),0.707107,1e-6);
approx(lowPassMagnitudeDb(1000,1000),-3.0103,1e-4);
approx(lowPassPhaseDeg(1000,1000),-45,1e-9);
approx(lowPassMagnitude(10000,1000),0.0995037,1e-6);
approx(lowPassPhaseDeg(10000,1000),-84.2894,1e-3);
});
