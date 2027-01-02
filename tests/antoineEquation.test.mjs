import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { antoinePressureMmhg, antoineTemperatureC } from '../src/core/antoineEquation.js';
test('antoineEquation', () => {
approx(antoinePressureMmhg(100),760.0863691649309,1e-9);
approx(antoineTemperatureC(760),99.99682973671645,1e-9);
});
