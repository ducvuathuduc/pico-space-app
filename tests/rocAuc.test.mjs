import test from 'node:test'; import assert from 'node:assert/strict';
import { rocAuc, youdenJ } from '../src/core/rocAuc.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('rocAuc', () => {
approx(rocAuc([0.9, 0.8, 0.2, 0.1], [1, 1, 0, 0]), 1);
approx(rocAuc([0.1, 0.2, 0.8, 0.9], [1, 1, 0, 0]), 0);
approx(rocAuc([0.5, 0.5], [1, 0]), 0.5);
approx(youdenJ([0.9, 0.1], [1, 0], 0.5), 1);
assert.throws(() => rocAuc([1], [1]), RangeError);
});
