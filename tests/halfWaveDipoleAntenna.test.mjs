import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { dipoleLengthM, monopoleLengthM, resonantFrequencyHz, DIPOLE_RADIATION_RESISTANCE_OHM } from '../src/core/halfWaveDipoleAntenna.js';
test('halfWaveDipoleAntenna', () => {
approx(dipoleLengthM(100e6,1),1.49896229,1e-8);
approx(dipoleLengthM(144e6),0.988899,1e-5);
approx(resonantFrequencyHz(1.49896229,1),100e6,1);
approx(monopoleLengthM(100e6,1),0.749481145,1e-8);
});
