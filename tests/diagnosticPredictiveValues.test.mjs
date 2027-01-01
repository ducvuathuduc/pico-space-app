import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { positivePredictiveValue, negativePredictiveValue, positiveLikelihoodRatio, negativeLikelihoodRatio } from '../src/core/diagnosticPredictiveValues.js';
test('diagnosticPredictiveValues', () => {
approx(positivePredictiveValue(0.95,0.90,0.01),0.08756,1e-4);
approx(negativePredictiveValue(0.95,0.90,0.01),0.999439,1e-5);
approx(positiveLikelihoodRatio(0.95,0.90),9.5,1e-9);
approx(negativeLikelihoodRatio(0.95,0.90),0.055556,1e-5);
});
