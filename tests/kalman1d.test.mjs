import test from 'node:test'; import assert from 'node:assert/strict';
import { createKalman1d } from '../src/core/kalman1d.js';
test('kalman1d converges toward a constant signal', () => {
  const kf = createKalman1d({ initial: 0 });
  const first = kf.update(10);
  assert.ok(first > 0 && first < 10);
  let last = first;
  for (let i = 0; i < 200; i++) last = kf.update(10);
  assert.ok(Math.abs(last - 10) < 0.1);
  assert.ok(kf.state().variance < 1);
});
