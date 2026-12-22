import test from 'node:test'; import assert from 'node:assert/strict';
import { wilsonLowerBound, rankByWilson } from '../src/core/wilsonScore.js';
test('wilsonScore rewards sample size at equal ratio', () => {
  assert.equal(wilsonLowerBound(0, 0), 0);
  assert.ok(Math.abs(wilsonLowerBound(9, 10) - 0.596) < 0.002);
  assert.ok(wilsonLowerBound(90, 100) > wilsonLowerBound(9, 10));
  const ranked = rankByWilson([
    { id: 'new', positive: 1, total: 1 },
    { id: 'proven', positive: 90, total: 100 },
  ]);
  assert.equal(ranked[0].id, 'proven');
});
