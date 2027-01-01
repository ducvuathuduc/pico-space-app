import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { colebrookFrictionFactor, haalandFrictionFactor, fullyRoughFrictionFactor } from '../src/core/colebrookFrictionFactor.js';
test('colebrookFrictionFactor', () => {
approx(colebrookFrictionFactor(1e5,0.001),0.0220,5e-4);
approx(colebrookFrictionFactor(1e5,0),0.0180,5e-4);
approx(fullyRoughFrictionFactor(0.01),0.03790,2e-4);
approx(haalandFrictionFactor(1e5,0.001),0.02197,5e-4);
});
