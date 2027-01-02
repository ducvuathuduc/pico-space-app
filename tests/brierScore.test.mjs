import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { brierScore, brierSkill } from '../src/core/brierScore.js';
test('brierScore', () => {
approx(brierScore([0.9,0.1],[1,0]),0.01,1e-9);
approx(brierSkill(0.1,0.25),0.6,1e-9);
});
