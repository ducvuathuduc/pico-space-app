import test from 'node:test'; import assert from 'node:assert/strict';
import { softmax, softmaxEntropy } from '../src/core/softmaxTemperature.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('softmaxTemperature', () => {
const p = softmax([1, 1]);
approx(p[0], 0.5); approx(p[1], 0.5);
approx(softmax([2, 0, -2]).reduce((a, b) => a + b, 0), 1, 1e-12);
assert.ok(softmax([1, 0], 0.1)[0] > softmax([1, 0], 10)[0]);
approx(softmaxEntropy([0, 0]), Math.LN2, 1e-12);
});
