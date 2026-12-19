import test from 'node:test'; import assert from 'node:assert/strict';
import { envelope } from '../src/core/hapticEnvelope.js';
test('rises then decays to zero', () => {
  assert.equal(envelope(0, 0.2), 0);
  assert.equal(envelope(0.02, 0.2), 1);
  assert.equal(envelope(0.2, 0.2), 0);
  assert.equal(envelope(0.5, 0.2), 0);
});
