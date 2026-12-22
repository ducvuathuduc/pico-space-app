import test from 'node:test'; import assert from 'node:assert/strict';
import { circleOverlapArea } from '../src/core/circleOverlap.js';
test('circleOverlapArea covers separate, contained and partial cases', () => {
  assert.equal(circleOverlapArea(1, 1, 2), 0);
  assert.equal(circleOverlapArea(1, 1, 3), 0);
  assert.ok(Math.abs(circleOverlapArea(2, 1, 0.5) - Math.PI) < 1e-12);
  assert.ok(Math.abs(circleOverlapArea(1, 1, 0) - Math.PI) < 1e-12);
  assert.ok(Math.abs(circleOverlapArea(1, 1, 1) - 1.2283696986) < 1e-9);
});
