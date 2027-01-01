import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { froudeNumber, sequentDepthM, hydraulicJumpEnergyLossM } from '../src/core/hydraulicJumpSequentDepth.js';
test('hydraulicJumpSequentDepth', () => {
approx(froudeNumber(8.858,0.5),4,0.01);
approx(sequentDepthM(0.5,4),2.58945,1e-4);
approx(hydraulicJumpEnergyLossM(0.5,2.58945),1.7615,1e-3);
});
