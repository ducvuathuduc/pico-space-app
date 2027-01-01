import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { solenoidInductanceH, solenoidFieldT, inductorStoredEnergyJ, MU0 } from '../src/core/solenoidInductance.js';
test('solenoidInductance', () => {
approx(solenoidInductanceH(1000,1e-4,0.1),1.25663706e-3,1e-10);
approx(solenoidFieldT(1000,0.1,2),0.0251327,1e-6);
approx(inductorStoredEnergyJ(1.25663706e-3,2),2.51327e-3,1e-7);
});
