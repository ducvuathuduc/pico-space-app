import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { wavelengthShiftPm, scatteredWavelengthPm } from '../src/core/comptonScattering.js';
test('comptonScattering', () => {
approx(wavelengthShiftPm(0),0,1e-12);
approx(wavelengthShiftPm(90),2.426,0.001);
approx(wavelengthShiftPm(180),4.853,0.001);
approx(scatteredWavelengthPm(71,90),73.426,0.001);
});
