import test from 'node:test'; import assert from 'node:assert/strict';
import { cartTotals } from '../src/core/cartTotals.js';
test('cartTotals applies discount before tax and counts items', () => {
  const r=cartTotals([{price:100000,qty:2},{price:50000,qty:1}],{discountRate:0.1,taxRate:0.08});
  assert.equal(r.subtotal,250000); assert.equal(r.discount,25000);
  assert.equal(r.tax,18000); assert.equal(r.total,243000); assert.equal(r.itemCount,3);
  assert.equal(cartTotals([]).total,0);
});
