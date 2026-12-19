import test from 'node:test'; import assert from 'node:assert/strict';
import { classifySwipe } from '../src/core/swipeGesture.js';
test('dominant axis wins, short swipes ignored', () => {
  assert.equal(classifySwipe(0.2, 0.05), 'right');
  assert.equal(classifySwipe(-0.01, -0.3), 'up');
  assert.equal(classifySwipe(0.01, 0.01), null);
});
