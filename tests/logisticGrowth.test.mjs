import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { populationAt, inflectionTime, maxGrowthRate } from '../src/core/logisticGrowth.js';
test('logisticGrowth', () => {
approx(populationAt(0,1000,0.1,10),10,1e-9);
approx(inflectionTime(1000,0.1,10),45.95,0.01);
approx(populationAt(inflectionTime(1000,0.1,10),1000,0.1,10),500,1e-6);
approx(maxGrowthRate(1000,0.1),25,1e-12);
});
