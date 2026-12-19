import test from 'node:test'; import assert from 'node:assert/strict';
import { ticketTotal } from '../src/core/ticketPricing.js';
test('student half, group discount tiers', () => {
  assert.equal(ticketTotal({ adults: 2 }), 240000);
  assert.equal(ticketTotal({ students: 2 }), 120000);
  assert.equal(ticketTotal({ adults: 10 }), 1020000);
});
