import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { scaledDotScore, attentionWeights, attentionOutput } from '../src/core/attentionScaledDotProduct.js';
test('attentionScaledDotProduct', () => {
approx(scaledDotScore([1,0],[1,0]),0.707107,1e-6);
approx(attentionWeights([1,0],[[1,0],[0,1]])[0],0.66976,1e-4);
approx(attentionWeights([1,0],[[1,0],[0,1]])[1],0.33024,1e-4);
approx(attentionOutput([1,0],[[1,0],[0,1]],[[1,2],[3,4]])[1],2.66048,1e-4);
});
