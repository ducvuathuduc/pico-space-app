import test from 'node:test'; import assert from 'node:assert/strict';
import { diceWays, diceSumProbability, diceMean, diceVariance } from '../src/core/diceProbability.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('diceProbability', () => {
  assert.equal(diceWays(2, 6, 7), 6);
  assert.equal(diceWays(2, 6, 2), 1);
  approx(diceSumProbability(2, 6, 7), 1 / 6, 1e-9);
  approx(diceMean(2, 6), 7, 1e-9);
  approx(diceVariance(1, 6), 35 / 12, 1e-9);
  approx(diceSumProbability(3, 6, 10), 27 / 216, 1e-9);
});
