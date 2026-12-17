import test from 'node:test'; import assert from 'node:assert/strict';
import { createHistory, unvisited } from '../src/core/history.js';
test('history is most-recent-first, deduped and capped', () => {
  const h = createHistory(3); h.visit('a'); h.visit('b'); h.visit('a'); h.visit('c'); h.visit('d');
  assert.deepEqual(h.list(), ['d','c','a']);
});
test('unvisited reports ids not yet seen', () => {
  const h = createHistory(); h.visit('b');
  assert.deepEqual(unvisited(['a','b','c'], h), ['a','c']); assert.throws(() => createHistory(0));
});
