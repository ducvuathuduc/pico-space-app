import test from 'node:test'; import assert from 'node:assert/strict';
import { waitMinutes, waitLabel } from '../src/core/queueWait.js';
test('wait scales with queue', () => {
  assert.equal(waitMinutes(0), 0); assert.equal(waitMinutes(4), 3);
  assert.equal(waitLabel(0), 'no wait'); assert.equal(waitLabel(9), 'long wait');
});
