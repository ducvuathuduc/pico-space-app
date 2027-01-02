import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { stokesEinsteinD, particleRadiusFromD } from '../src/core/stokesEinsteinDiffusivity.js';
test('stokesEinsteinDiffusivity', () => {
approx(stokesEinsteinD(298.15,0.00089,1e-9),2.4537310954445184e-10,1e-9);
approx(particleRadiusFromD(298.15,0.00089,stokesEinsteinD(298.15,0.00089,2e-9)),2e-09,1e-9);
});
