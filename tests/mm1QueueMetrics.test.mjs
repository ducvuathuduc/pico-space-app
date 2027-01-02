import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { mm1Utilization, mm1MeanInSystem, mm1MeanWaitQueue } from '../src/core/mm1QueueMetrics.js';
test('mm1QueueMetrics', () => {
approx(mm1Utilization(8,10),0.8,1e-9);
approx(mm1MeanInSystem(8,10),4,1e-9);
approx(mm1MeanWaitQueue(8,10),0.4,1e-9);
});
