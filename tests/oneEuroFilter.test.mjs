import test from 'node:test'; import assert from 'node:assert/strict';
import { createOneEuroFilter } from '../src/core/oneEuroFilter.js';
test('oneEuroFilter smooths jitter but follows steps', () => {
  const f = createOneEuroFilter();
  assert.equal(f.filter(5, 0), 5);
  assert.equal(f.filter(5, 1/90), 5); // constant input stays put
  const stepped = f.filter(6, 2/90);
  assert.ok(stepped > 5 && stepped < 6, `partial step, got ${stepped}`);
  let v = stepped;
  for (let i = 3; i < 300; i++) v = f.filter(6, i/90);
  assert.ok(Math.abs(v - 6) < 0.01, `converges, got ${v}`);
  f.reset();
  assert.equal(f.filter(2, 10), 2);
});
