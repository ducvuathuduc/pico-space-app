import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { velocityFromPressureRise, pressureRiseFromVelocity } from '../src/core/pitotTubeVelocity.js';
test('pitotTubeVelocity', () => {
approx(velocityFromPressureRise(600,1.2),31.623,0.001);
approx(pressureRiseFromVelocity(31.623,1.2),600,0.1);
approx(velocityFromPressureRise(pressureRiseFromVelocity(50,1.225),1.225),50,1e-9);
});
