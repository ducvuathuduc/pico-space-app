import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { bmFromInertia, metacentricHeightM, rightingArmM, isStable } from '../src/core/metacentricHeight.js';
test('metacentricHeight', () => {
approx(bmFromInertia(5000,2000),2.5,1e-12);
approx(metacentricHeightM(1,2.5,3),0.5,1e-12);
approx(rightingArmM(0.5,30),0.25,1e-12);
assert.equal(isStable(0.5),true);
assert.equal(isStable(-0.1),false);
});
