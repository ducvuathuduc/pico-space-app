import test from 'node:test'; import assert from 'node:assert/strict';
import { decayFactor, decayedScore } from '../src/core/exponentialDecayScore.js';
test('exponentialDecayScore halves per half-life', () => {
  assert.equal(decayFactor(0, 1000), 1);
  assert.equal(decayFactor(1000, 1000), 0.5);
  assert.equal(decayFactor(2000, 1000), 0.25);
  const score = decayedScore([{ t: 1000, weight: 2 }, { t: 0, weight: 2 }], 1000, 1000);
  assert.equal(score, 3);
  assert.throws(() => decayFactor(0, 0));
});
