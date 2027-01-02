import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { pumpFlowAtSpeed, pumpHeadAtSpeed, pumpPowerAtSpeed } from '../src/core/pumpAffinityLaws.js';
test('pumpAffinityLaws', () => {
approx(pumpFlowAtSpeed(100,1000,1200),120,1e-9);
approx(pumpHeadAtSpeed(50,1000,1200),72,1e-9);
approx(pumpPowerAtSpeed(10,1000,1200),17.28,1e-9);
});
