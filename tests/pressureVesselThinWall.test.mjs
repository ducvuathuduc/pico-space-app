import test from 'node:test'; import assert from 'node:assert/strict';
import { hoopStressPa, longitudinalStressPa, sphereStressPa, requiredThicknessM } from '../src/core/pressureVesselThinWall.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('pressureVesselThinWall', () => {
approx(hoopStressPa(2e6,0.5,0.01),100e6);
approx(longitudinalStressPa(2e6,0.5,0.01),50e6);
approx(sphereStressPa(2e6,0.5,0.01),50e6);
approx(requiredThicknessM(2e6,0.5,100e6),0.01);
});
