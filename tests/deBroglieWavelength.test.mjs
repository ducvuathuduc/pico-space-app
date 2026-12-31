import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { wavelengthFromVelocity, wavelengthFromMomentum, momentumFromWavelength } from '../src/core/deBroglieWavelength.js';
test('deBroglieWavelength', () => {
// Electron at 1e6 m/s: lambda about 0.727 nm.
approx(wavelengthFromVelocity(9.1093837e-31,1e6),7.27e-10,0.01e-10);
approx(momentumFromWavelength(wavelengthFromMomentum(2e-24)),2e-24,1e-36);
});
