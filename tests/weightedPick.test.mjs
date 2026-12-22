import test from 'node:test'; import assert from 'node:assert/strict';
import { pickWeighted } from '../src/core/weightedPick.js';
test('pickWeighted respects weights and skips zero weights', () => {
  const items = [{ id: 'a', weight: 1 }, { id: 'skip', weight: 0 }, { id: 'b', weight: 3 }];
  assert.equal(pickWeighted(items, () => 0.1).id, 'a');
  assert.equal(pickWeighted(items, () => 0.25).id, 'b');
  assert.equal(pickWeighted(items, () => 0.999).id, 'b');
  assert.throws(() => pickWeighted([{ id: 'x', weight: 0 }], () => 0));
});
