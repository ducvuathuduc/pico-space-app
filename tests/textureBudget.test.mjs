import test from 'node:test'; import assert from 'node:assert/strict';
import { mipBytes, chooseMip } from '../src/core/textureBudget.js';
test('mip bytes and selection', () => {
  assert.equal(mipBytes(1024, 1024), 4194304);
  assert.equal(chooseMip(1024, 1024, 4194304), 0);
  assert.equal(chooseMip(1024, 1024, 1048576), 1);
});
