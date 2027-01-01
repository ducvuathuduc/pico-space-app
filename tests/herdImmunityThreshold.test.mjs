import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { herdImmunityThreshold, effectiveReproductionNumber, criticalVaccinationCoverage } from '../src/core/herdImmunityThreshold.js';
test('herdImmunityThreshold', () => {
approx(herdImmunityThreshold(3),0.666667,1e-6);
approx(effectiveReproductionNumber(3,0.5),1.5,1e-12);
approx(criticalVaccinationCoverage(3,0.9),0.740741,1e-6);
});
