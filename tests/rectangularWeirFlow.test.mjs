import test from 'node:test'; import assert from 'node:assert/strict';
import { weirFlowM3s, weirHeadM } from '../src/core/rectangularWeirFlow.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('rectangularWeirFlow', () => {
approx(weirFlowM3s(1,1,false),1.838,1e-9);
approx(weirFlowM3s(2,0.5,false),1.838*2*Math.pow(0.5,1.5),1e-9);
assert.ok(weirFlowM3s(2,0.5,true)<weirFlowM3s(2,0.5,false));
approx(weirHeadM(1,1.838),1,1e-9);
});
