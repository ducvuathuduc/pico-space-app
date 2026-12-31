import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { throatVelocity, pressureDropPa, flowRateFromDrop } from '../src/core/venturiFlow.js';
test('venturiFlow', () => {
approx(throatVelocity(2,0.02,0.01),4,1e-12);
approx(pressureDropPa(1000,2,0.02,0.01),6000,1e-9);
approx(flowRateFromDrop(1000,0.02,0.01,6000),0.04,1e-12);
});
