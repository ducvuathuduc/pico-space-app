import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { angularMomentum, rotationalKineticEnergy, torqueFromAngularAcceleration, omegaFromAngularMomentum } from '../src/core/angularMomentum.js';
test('angularMomentum', () => {
approx(angularMomentum(2,3),6,1e-12);
approx(rotationalKineticEnergy(2,3),9,1e-12);
approx(torqueFromAngularAcceleration(2,0.5),1,1e-12);
// Figure skater: halving inertia at fixed L doubles omega.
approx(omegaFromAngularMomentum(6,1),6,1e-12);
});
