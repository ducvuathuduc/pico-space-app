import test from 'node:test'; import assert from 'node:assert/strict';
import { createPointsWallet } from '../src/core/pointsExpiry.js';
test('pointsExpiry redeems earliest-expiring lots first', () => {
  const wallet = createPointsWallet();
  wallet.add(100, 10); wallet.add(50, 20);
  assert.equal(wallet.balance(0), 150);
  assert.deepEqual(wallet.redeem(120, 0), { ok: true, redeemed: 120 });
  assert.equal(wallet.balance(0), 30);
  assert.equal(wallet.balance(25), 0);
  wallet.add(40, 30);
  assert.deepEqual(wallet.redeem(60, 26), { ok: false, redeemed: 0 });
  assert.equal(wallet.balance(26), 40);
});
