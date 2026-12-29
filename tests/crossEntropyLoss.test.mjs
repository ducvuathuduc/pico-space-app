import test from 'node:test'; import assert from 'node:assert/strict';
import { crossEntropyLoss, binaryCrossEntropy, meanCrossEntropy } from '../src/core/crossEntropyLoss.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('crossEntropyLoss', () => {
approx(crossEntropyLoss([0.8, 0.2], 0), 0.22314, 1e-5);
approx(crossEntropyLoss([1, 0], 0), 0);
approx(binaryCrossEntropy(0.8, 1), 0.22314, 1e-5);
approx(binaryCrossEntropy(0.8, 0), 1.60944, 1e-5);
approx(meanCrossEntropy([[[0.8, 0.2], 0], [[0.2, 0.8], 1]]), 0.22314, 1e-5);
});
