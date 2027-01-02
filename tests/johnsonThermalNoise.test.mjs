import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { johnsonNoiseVrms, thermalNoisePower } from '../src/core/johnsonThermalNoise.js';
test('johnsonThermalNoise', () => {
approx(johnsonNoiseVrms(290,50,1e6),8.948611177160397e-07,1e-9);
approx(thermalNoisePower(290,1e6),4.0038821e-15,1e-9);
});
