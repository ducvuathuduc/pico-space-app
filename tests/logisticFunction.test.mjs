import test from 'node:test'; import assert from 'node:assert/strict';
import { sigmoid, logit, sigmoidDerivative, softplus } from '../src/core/logisticFunction.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('logisticFunction', () => {
approx(sigmoid(0), 0.5);
approx(sigmoid(1000), 1); approx(sigmoid(-1000), 0);
approx(logit(0.5), 0); approx(logit(sigmoid(2.5)), 2.5, 1e-12);
approx(sigmoidDerivative(0), 0.25);
approx(softplus(0), Math.LN2, 1e-12);
});
