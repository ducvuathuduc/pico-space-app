import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { wordErrorRate, wordAccuracy, characterErrorRate } from '../src/core/wordErrorRate.js';
test('wordErrorRate', () => {
approx(wordErrorRate(2,1,1,20),0.2,1e-12);
approx(wordAccuracy(2,1,1,20),0.8,1e-12);
approx(characterErrorRate(3,2,0,100),0.05,1e-12);
approx(wordAccuracy(30,0,0,20),0,1e-12);
});
