import test from 'node:test'; import assert from 'node:assert/strict';
import { loadAmps, requiredBreakerAmps, nextStandardBreaker, maxWatts } from '../src/core/breakerSize.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('breakerSize', () => {
  approx(loadAmps(2400, 120), 20, 1e-9);
  approx(requiredBreakerAmps(2400, 120), 25, 1e-9);
  assert.equal(nextStandardBreaker(25), 25);
  assert.equal(nextStandardBreaker(26), 30);
  approx(maxWatts(20, 120), 1920, 1e-9);
  assert.equal(nextStandardBreaker(500), null);
});
