import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { deepWaterWavelengthM, phaseSpeedMs, groupSpeedMs } from '../src/core/oceanWaveDispersion.js';
test('oceanWaveDispersion', () => {
// 10 s swell: wavelength about 156 m, travelling about 15.6 m/s.
approx(deepWaterWavelengthM(10),156.13,0.05);
approx(phaseSpeedMs(10),15.613,0.005);
approx(groupSpeedMs(10),7.807,0.005);
});
