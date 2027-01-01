import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { thermalVoltageV, diodeCurrentA, diodeVoltageV, diodeDynamicResistanceOhm } from '../src/core/diodeShockleyEquation.js';
test('diodeShockleyEquation', () => {
approx(thermalVoltageV(300),0.025852,1e-6);
approx(diodeCurrentA(0.7,1e-14),5.746e-3,3e-4);
approx(diodeVoltageV(0.005746,1e-14),0.7,0.005);
approx(diodeDynamicResistanceOhm(0.001),25.852,0.01);
});
