import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { moleFraction, solutionVaporPressure, vaporPressureLowering } from '../src/core/raoultVaporPressure.js';
test('raoultVaporPressure', () => {
// Water at 25 C: P0 = 23.8 torr; x_solvent 0.9 lowers it to 21.42 torr.
approx(moleFraction(9,10),0.9,1e-12);
approx(solutionVaporPressure(0.9,23.8),21.42,1e-9);
approx(vaporPressureLowering(0.1,23.8),2.38,1e-9);
});
