import test from 'node:test'; import assert from 'node:assert/strict';
import { occupancyStatus } from '../src/core/occupancyStatus.js';
test('thresholds', () => {
  assert.equal(occupancyStatus(10, 10), 'full');
  assert.equal(occupancyStatus(8, 10), 'busy');
  assert.equal(occupancyStatus(1, 10), 'quiet');
  assert.equal(occupancyStatus(0, 0), 'closed');
});
