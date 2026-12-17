import test from 'node:test'; import assert from 'node:assert/strict';
import { createSessionStats } from '../src/core/stats.js';
test('counts selections and accumulates dwell with injected clock', () => {
  let now = 1000; const s = createSessionStats(() => now);
  s.select('a'); now += 2000; s.select('b'); now += 500; s.select('a'); now += 100;
  const snap = s.snapshot();
  assert.equal(snap.totalSelections, 3); assert.equal(snap.uniqueViewed, 2);
  assert.equal(snap.perExhibit.find((x) => x.id === 'a').dwellMs, 2100);
  assert.equal(snap.perExhibit.find((x) => x.id === 'b').dwellMs, 500);
});
test('clearing selection stops dwell accrual', () => {
  let now = 0; const s = createSessionStats(() => now);
  s.select('a'); now = 1000; s.select(null); now = 9000;
  assert.equal(s.snapshot().perExhibit[0].dwellMs, 1000);
});
