import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { pwmAverageVoltage, pwmRmsVoltage, dutyCycleForVoltage } from '../src/core/pwmDutyCycleVoltage.js';
test('pwmDutyCycleVoltage', () => {
approx(pwmAverageVoltage(12,0.25),3,1e-9);
approx(pwmRmsVoltage(12,0.25),6,1e-9);
approx(dutyCycleForVoltage(3.3,5),0.66,1e-9);
});
