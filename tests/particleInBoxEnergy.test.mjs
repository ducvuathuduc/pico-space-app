import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { energyEv, transitionEv } from '../src/core/particleInBoxEnergy.js';
test('particleInBoxEnergy', () => {
// Electron in a 1 nm box: ground level about 0.376 eV, levels scale as n^2.
approx(energyEv(1,9.1093837e-31,1e-9),0.376,0.002);
approx(energyEv(2,9.1093837e-31,1e-9),4*energyEv(1,9.1093837e-31,1e-9),1e-12);
approx(transitionEv(1,2,9.1093837e-31,1e-9),3*0.376,0.01);
});
