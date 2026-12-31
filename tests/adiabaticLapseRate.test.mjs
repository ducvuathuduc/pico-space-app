import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { dryParcelTemperatureC, saturatedParcelTemperatureC } from '../src/core/adiabaticLapseRate.js';
test('adiabaticLapseRate', () => {
approx(dryParcelTemperatureC(20,2000),0.4,1e-9);
approx(saturatedParcelTemperatureC(20,2000),9.0,1e-9);
approx(dryParcelTemperatureC(20,0),20,1e-12);
});
