import test from 'node:test'; import assert from 'node:assert/strict';
import { passthroughAlpha } from '../src/core/passthroughBlend.js';
test('calm and central means no passthrough', () => {
  assert.equal(passthroughAlpha(0.5, 2), 0);
  assert.equal(passthroughAlpha(2.5, 2), 1);
  assert.equal(passthroughAlpha(0.5, 0), 1);
});
