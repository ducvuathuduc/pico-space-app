import test from 'node:test'; import assert from 'node:assert/strict';
import { createInventoryHold } from '../src/core/inventoryHold.js';
test('inventoryHold reserves, expires and commits stock', () => {
  const inv = createInventoryHold(5);
  assert.equal(inv.reserve('a', 3, 0, 1000), true);
  assert.equal(inv.available(0), 2);
  assert.equal(inv.reserve('b', 3, 0, 1000), false);
  assert.equal(inv.available(1001), 5);
  assert.equal(inv.reserve('c', 2, 1001, 1000), true);
  assert.equal(inv.commit('c', 1500), true);
  assert.equal(inv.onHand, 3);
  assert.equal(inv.commit('missing', 1500), false);
});
