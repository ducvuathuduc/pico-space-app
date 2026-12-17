import test from 'node:test'; import assert from 'node:assert/strict';
import { createTour } from '../src/core/tour.js';
test('tour walks in order, reports progress and wraps', () => {
  const t = createTour(['a','b','c']); assert.equal(t.state.active, false);
  assert.equal(t.next().currentId, 'a'); assert.equal(t.next().currentId, 'b');
  assert.equal(t.state.progress, 2/3); t.next(); assert.equal(t.next().currentId, 'a');
  assert.equal(t.prev().currentId, 'c');
});
test('non-wrapping tour stops at ends; bad ids rejected; stop resets', () => {
  const t = createTour(['a','b'], { wrap: false });
  t.start('b'); assert.equal(t.next().currentId, 'b'); assert.equal(t.state.isLast, true);
  assert.throws(() => createTour([])); assert.throws(() => createTour(['a','a']));
  assert.throws(() => t.goTo('x')); assert.equal(t.stop().active, false);
});
