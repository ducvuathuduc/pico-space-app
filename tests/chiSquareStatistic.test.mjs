import test from 'node:test'; import assert from 'node:assert/strict';
import { chiSquareStatistic, chiSquareDof } from '../src/core/chiSquareStatistic.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('chiSquareStatistic', () => {
approx(chiSquareStatistic([10, 20, 30], [20, 20, 20]), 10);
approx(chiSquareStatistic([5, 5], [5, 5]), 0);
assert.equal(chiSquareDof(6), 5);
assert.equal(chiSquareDof(6, 2), 3);
assert.throws(() => chiSquareStatistic([1], [0]), RangeError);
});
