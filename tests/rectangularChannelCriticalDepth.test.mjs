import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { criticalDepthM, criticalVelocityMS, specificEnergyM, minSpecificEnergyM } from '../src/core/rectangularChannelCriticalDepth.js';
test('rectangularChannelCriticalDepth', () => {
approx(criticalDepthM(2),0.7415,1e-3);
approx(criticalVelocityMS(2),2.697,0.01);
approx(specificEnergyM(1,2),1.20387,1e-4);
approx(minSpecificEnergyM(2),1.1123,0.01);
});
