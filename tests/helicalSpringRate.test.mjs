import test from 'node:test'; import assert from 'node:assert/strict';
import { springRateNm, springDeflectionM, springEnergyJ, springIndex } from '../src/core/helicalSpringRate.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('helicalSpringRate', () => {
// Steel G=79 GPa, d=2mm, D=20mm, N=10 -> k about 1975 N/m.
approx(springRateNm(79e9,0.002,0.02,10),1975,1);
approx(springDeflectionM(19.75,1975),0.01,1e-9);
approx(springEnergyJ(100,0.1),5,1e-9);
approx(springIndex(0.02,0.002),10,1e-9);
});
