import test from 'node:test'; import assert from 'node:assert/strict';
import { expectedScore, updateElo } from '../src/core/eloRating.js';
test('eloRating is zero-sum and rewards upsets', () => {
  assert.equal(expectedScore(1500, 1500), 0.5);
  assert.deepEqual(updateElo(1500, 1500, 1), [1516, 1484]);
  const [underdog] = updateElo(1200, 1800, 1);
  assert.ok(underdog - 1200 > 16);
  const [a, b] = updateElo(1600, 1400, 0.5);
  assert.ok(Math.abs(a + b - 3000) < 1e-9);
});
