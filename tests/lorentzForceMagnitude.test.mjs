import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { magneticForceN, cyclotronRadiusM, cyclotronAngularFreqRadS } from '../src/core/lorentzForceMagnitude.js';
test('lorentzForceMagnitude', () => {
approx(magneticForceN(1.602176634e-19,1e6,1),1.602176634e-13,1e-21);
approx(cyclotronRadiusM(9.1093837e-31,1e6,1.602176634e-19,1),5.686e-6,1e-8);
approx(cyclotronAngularFreqRadS(1.602176634e-19,9.1093837e-31,1),1.7588e11,1e8);
});
