import test from 'node:test'; import assert from 'node:assert/strict';
import { createTelemetryBatch } from '../src/core/telemetryBatch.js';
test('flushes by size and by age', () => {
  const b = createTelemetryBatch({ maxSize: 2, maxAgeMs: 1000 });
  assert.equal(b.push('a', 0), null); assert.deepEqual(b.push('b', 10), ['a','b']);
  b.push('c', 100); assert.equal(b.poll(1099), null); assert.deepEqual(b.poll(1100), ['c']);
});
test('drops oldest past capacity', () => {
  const b = createTelemetryBatch({ maxSize: 99, capacity: 2 });
  b.push(1,0); b.push(2,0); b.push(3,0);
  assert.equal(b.dropped, 1); assert.deepEqual(b.flush(), [2,3]);
});
