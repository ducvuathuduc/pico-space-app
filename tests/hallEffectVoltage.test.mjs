import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { hallVoltageV, hallCoefficientM3PerC, carrierDensityFromHallCoefficient } from '../src/core/hallEffectVoltage.js';
test('hallEffectVoltage', () => {
approx(hallVoltageV(0.1,1,1e28,1e-4),6.242e-7,1e-9);
approx(hallCoefficientM3PerC(1e28,-1),-6.242e-10,1e-12);
approx(carrierDensityFromHallCoefficient(6.242e-10),1e28,1e25);
});
