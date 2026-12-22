import test from 'node:test'; import assert from 'node:assert/strict';
import { createRingBuffer } from '../src/core/ringBuffer.js';
test('ringBuffer overwrites oldest and keeps order', () => {
  const rb = createRingBuffer(3);
  [1, 2, 3, 4, 5].forEach((v) => rb.push(v));
  assert.deepEqual(rb.toArray(), [3, 4, 5]);
  assert.equal(rb.latest(), 5); assert.equal(rb.size, 3); assert.equal(rb.isFull, true);
  rb.clear(); assert.deepEqual(rb.toArray(), []); assert.equal(rb.latest(), undefined);
  assert.throws(() => createRingBuffer(0));
});
