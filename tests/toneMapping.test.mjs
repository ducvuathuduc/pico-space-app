import test from 'node:test'; import assert from 'node:assert/strict';
import { reinhard, aces, toneMapColor } from '../src/core/toneMapping.js';
test('toneMapping curves are monotonic and bounded', () => {
  assert.equal(reinhard(0), 0); assert.equal(reinhard(1), 0.5);
  assert.equal(aces(0), 0);
  assert.ok(Math.abs(aces(1) - 0.8038) < 0.001);
  assert.ok(aces(10) > aces(1) && aces(10) <= 1);
  assert.equal(aces(-5), 0);
  assert.deepEqual(toneMapColor([0, 1, 0], 1, 'reinhard'), [0, 0.5, 0]);
});
