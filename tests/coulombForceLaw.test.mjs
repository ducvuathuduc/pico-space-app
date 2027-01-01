import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { coulombForceN, coulombPotentialEnergyJ, COULOMB_CONSTANT } from '../src/core/coulombForceLaw.js';
test('coulombForceLaw', () => {
approx(coulombForceN(1e-6,1e-6,0.1),0.898755,1e-5);
approx(coulombForceN(1e-6,-1e-6,0.1),-0.898755,1e-5);
approx(coulombPotentialEnergyJ(1e-6,1e-6,0.1),0.0898755,1e-6);
});
