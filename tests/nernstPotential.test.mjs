import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { cellPotentialV, standardPotentialFromEquilibrium } from '../src/core/nernstPotential.js';
test('nernstPotential', () => {
approx(cellPotentialV(1.1,2,1),1.1,1e-12);
approx(cellPotentialV(1.1,1,10),1.1-0.059157,1e-9);
approx(standardPotentialFromEquilibrium(1,1e10),0.59157,1e-9);
});
