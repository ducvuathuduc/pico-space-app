import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { creatinineClearance } from '../src/core/cockcroftGault.js';
test('cockcroftGault', () => {
approx(creatinineClearance(40,70,1.0),97.22,0.01);
approx(creatinineClearance(40,70,1.0,true),82.64,0.01);
approx(creatinineClearance(70,70,2.0),34.03,0.01);
});
