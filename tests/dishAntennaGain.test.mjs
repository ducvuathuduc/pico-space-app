import test from 'node:test'; import assert from 'node:assert/strict';
import { dishGainLinear, dishGainDbi, dishBeamwidthDeg, wavelengthM } from '../src/core/dishAntennaGain.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('dishAntennaGain', () => {
approx(wavelengthM(299792458),1,1e-9);
// 1 m dish at 12 GHz (lambda 0.025 m), eta 0.65 -> about 40.1 dBi.
approx(dishGainDbi(1,wavelengthM(12e9)),40.1,0.3);
approx(dishBeamwidthDeg(1,0.025),1.75,1e-9);
assert.ok(dishGainLinear(2,0.025)>dishGainLinear(1,0.025));
});
