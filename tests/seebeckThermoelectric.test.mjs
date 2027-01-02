import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { seebeckVoltage, thermoelectricZT, peltierHeatRate } from '../src/core/seebeckThermoelectric.js';
test('seebeckThermoelectric', () => {
approx(seebeckVoltage(200e-6,50),0.01,1e-9);
approx(thermoelectricZT(200e-6,1e5,300,1.5),0.7999999999999999,1e-9);
approx(peltierHeatRate(200e-6,300,2),0.12000000000000001,1e-9);
});
