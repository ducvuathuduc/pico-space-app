import test from 'node:test'; import assert from 'node:assert/strict';
import { gearModuleMm, pitchDiameterMm, circularPitchMm, centreDistanceMm, tipDiameterMm } from '../src/core/gearModule.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('gearModule', () => {
approx(gearModuleMm(60,30),2);
approx(pitchDiameterMm(2,30),60);
approx(circularPitchMm(2),2*Math.PI);
approx(centreDistanceMm(2,20,40),60);
approx(tipDiameterMm(2,30),64);
});
