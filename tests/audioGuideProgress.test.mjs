import test from 'node:test'; import assert from 'node:assert/strict';
import { guideProgress } from '../src/core/audioGuideProgress.js';
test('weighted by chapter length', () => {
  const ch = [{seconds:60},{seconds:60}];
  assert.equal(guideProgress(ch, 0, 0.5), 0.25);
  assert.equal(guideProgress(ch, 1, 1), 1);
  assert.equal(guideProgress([], 0, 0), 0);
});
