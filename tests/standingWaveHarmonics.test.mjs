import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { harmonicFrequencyHz, harmonicWavelengthM, waveSpeedMs } from '../src/core/standingWaveHarmonics.js';
test('standingWaveHarmonics', () => {
approx(waveSpeedMs(100,0.01),100,1e-12);
approx(harmonicFrequencyHz(1,0.65,100,0.01),76.923,0.001);
approx(harmonicFrequencyHz(3,0.65,100,0.01),3*76.923,0.01);
approx(harmonicWavelengthM(2,0.65),0.65,1e-12);
});
