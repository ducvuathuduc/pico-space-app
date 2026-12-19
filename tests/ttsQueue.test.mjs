import test from 'node:test'; import assert from 'node:assert/strict';
import { chunkForTts, clampRate } from '../src/core/ttsQueue.js';
test('chunks respect limit, rate clamped', () => {
  const chunks = chunkForTts('One two three. Four five six. Seven eight nine.', 20);
  assert.ok(chunks.every(c => c.length <= 20));
  assert.equal(clampRate(3), 2); assert.equal(clampRate(0.1), 0.5);
});
