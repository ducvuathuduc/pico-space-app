import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { michaelisMentenRate, substrateForRateFraction, lineweaverBurkInverseRate } from '../src/core/michaelisMentenKinetics.js';
test('michaelisMentenKinetics', () => {
approx(michaelisMentenRate(100,5,5),50,1e-9);
approx(michaelisMentenRate(100,5,45),90,1e-9);
approx(substrateForRateFraction(5,0.9),45,1e-9);
approx(lineweaverBurkInverseRate(100,5,5),0.02,1e-12);
});
