import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { shallowWaterSpeedMs, shallowWaterSpeedKmh, travelTimeHours } from '../src/core/tsunamiSpeed.js';
test('tsunamiSpeed', () => {
// 4000 m ocean: about 198 m/s, jet-airliner pace.
approx(shallowWaterSpeedMs(4000),198.09,0.01);
approx(shallowWaterSpeedKmh(4000),713.1,0.5);
approx(travelTimeHours(713.1,4000),1,0.01);
});
