import test from 'node:test'; import assert from 'node:assert/strict';
import { bayesPosterior, bayesOdds, oddsToProbability } from '../src/core/bayesRule.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bayesRule', () => {
approx(bayesPosterior(0.01, 0.99, 0.05), 1 / 6, 1e-9);
approx(bayesPosterior(0.5, 1, 0), 1);
approx(oddsToProbability(bayesOdds(0.01, 0.99, 0.05)), 1 / 6, 1e-9);
assert.ok(bayesPosterior(0.9, 0.99, 0.05) > 0.99);
});
