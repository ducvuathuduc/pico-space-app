import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { synchronousSpeedRpm, motorSlip, rotorFrequency } from '../src/core/inductionMotorSlip.js';
test('inductionMotorSlip', () => {
approx(synchronousSpeedRpm(50,4),1500,1e-9);
approx(motorSlip(1500,1440),0.04,1e-9);
approx(rotorFrequency(0.04,50),2,1e-9);
});
