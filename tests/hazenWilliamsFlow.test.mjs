import test from 'node:test'; import assert from 'node:assert/strict';
import { hazenWilliamsHeadLossM, hazenWilliamsFlowM3s } from '../src/core/hazenWilliamsFlow.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('hazenWilliamsFlow', () => {
const hf=hazenWilliamsHeadLossM(100,0.01,130,0.1);
approx(hf,1.9,0.3); // roughly 1.9 m over 100 m for this case
approx(hazenWilliamsFlowM3s(100,hf,130,0.1),0.01,1e-9);
assert.ok(hazenWilliamsHeadLossM(100,0.01,100,0.1)>hf); // rougher pipe loses more
});
