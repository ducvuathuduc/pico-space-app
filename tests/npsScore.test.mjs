import test from 'node:test'; import assert from 'node:assert/strict';
import { nps } from '../src/core/npsScore.js';
test('promoters minus detractors', () => {
  assert.equal(nps([10, 9, 7, 5]), 25);
  assert.equal(nps([10, 10]), 100);
  assert.equal(nps([]), null);
});
