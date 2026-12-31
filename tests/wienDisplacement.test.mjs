import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { peakWavelengthNm, temperatureFromPeakNm } from '../src/core/wienDisplacement.js';
test('wienDisplacement', () => {
// Sun surface ~5800 K peaks near 500 nm; human body 310 K peaks in infrared.
approx(peakWavelengthNm(5800),499.6,0.5);
approx(peakWavelengthNm(310),9348,5);
approx(temperatureFromPeakNm(peakWavelengthNm(5800)),5800,1e-9);
});
