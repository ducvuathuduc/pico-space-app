import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { vonMisesPlaneStress, vonMisesPrincipal, yieldSafetyFactor } from '../src/core/vonMisesStress.js';
test('vonMisesStress', () => {
approx(vonMisesPlaneStress(100,50,30),100.995,0.01);
approx(vonMisesPlaneStress(200,0,0),200,1e-9);
approx(vonMisesPrincipal(200,100,0),173.205,0.01);
approx(yieldSafetyFactor(250,100.995),2.4754,1e-3);
});
