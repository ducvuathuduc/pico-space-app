import test from 'node:test'; import assert from 'node:assert/strict';
import { minCoins, coinChangeWays } from '../src/core/coinChangeMin.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('coinChangeMin', () => {
assert.equal(minCoins([1, 2, 5], 11), 3);
assert.equal(minCoins([2], 3), -1);
assert.equal(minCoins([1, 3, 4], 6), 2);
assert.equal(coinChangeWays([1, 2], 3), 2);
assert.equal(coinChangeWays([1, 2, 5], 5), 4);
});
