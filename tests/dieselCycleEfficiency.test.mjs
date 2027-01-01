import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { dieselEfficiency } from '../src/core/dieselCycleEfficiency.js';
test('dieselCycleEfficiency', () => {
approx(dieselEfficiency(18,2),0.63157,1e-3);
approx(dieselEfficiency(10,1),0.601893,1e-5);
approx(dieselEfficiency(18,2)>dieselEfficiency(18,3)?1:0,1,0);
});
