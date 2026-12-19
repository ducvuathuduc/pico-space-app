import test from 'node:test'; import assert from 'node:assert/strict';
import { visibleExhibits } from '../src/core/ageGate.js';
test('filters by rating cap', () => {
  const list = [{id:1,rating:'everyone'},{id:2,rating:'teen'},{id:3,rating:'mature'}];
  assert.deepEqual(visibleExhibits(list, 'teen').map(e => e.id), [1, 2]);
  assert.deepEqual(visibleExhibits(list, 'everyone').map(e => e.id), [1]);
});
