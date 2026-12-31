import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { maxKineticEnergyEv, thresholdWavelengthNm, photonEnergyEv, emitsElectrons } from '../src/core/photoelectricEffect.js';
test('photoelectricEffect', () => {
// Sodium work function 2.28 eV -> threshold near 544 nm.
approx(thresholdWavelengthNm(2.28),543.8,0.5);
approx(maxKineticEnergyEv(3.0,2.28),0.72,1e-12);
approx(photonEnergyEv(620),2.0,0.01);
assert.equal(emitsElectrons(2.0,2.28),false);
});
