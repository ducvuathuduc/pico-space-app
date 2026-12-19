import test from 'node:test'; import assert from 'node:assert/strict';
import { captionCues } from '../src/core/subtitleTiming.js';
test('cues are sequential and readable', () => {
  const cues = captionCues('Hello gallery visitors welcome today');
  assert.equal(cues.length, 1); assert.equal(cues[0].start, 0);
  assert.ok(cues[0].end > cues[0].start);
  assert.deepEqual(captionCues(''), []);
});
