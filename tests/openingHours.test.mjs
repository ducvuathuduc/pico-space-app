import test from 'node:test'; import assert from 'node:assert/strict';
import { isOpenAt } from '../src/core/openingHours.js';
test('normal and overnight ranges', () => {
  assert.equal(isOpenAt(10, 9, 21), true); assert.equal(isOpenAt(22, 9, 21), false);
  assert.equal(isOpenAt(1, 22, 2), true); assert.equal(isOpenAt(12, 22, 2), false);
});
