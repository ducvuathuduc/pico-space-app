import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { solubilityAB, solubilityAB2, kspFromSolubilityAB, kspFromSolubilityAB2 } from '../src/core/solubilityKsp.js';
test('solubilityKsp', () => {
// AgCl Ksp 1.8e-10 -> s about 1.34e-5 mol/L.
approx(solubilityAB(1.8e-10),1.342e-5,0.001e-5);
// CaF2 Ksp 3.9e-11 -> s about 2.14e-4 mol/L.
approx(solubilityAB2(3.9e-11),2.14e-4,0.01e-4);
approx(kspFromSolubilityAB(solubilityAB(1.8e-10)),1.8e-10,1e-22);
approx(kspFromSolubilityAB2(solubilityAB2(3.9e-11)),3.9e-11,1e-22);
});
