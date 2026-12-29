import test from 'node:test'; import assert from 'node:assert/strict';
import { giniCoefficient, lorenzPoints } from '../src/core/giniCoefficient.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('giniCoefficient', () => {
approx(giniCoefficient([5, 5, 5, 5]), 0, 1e-12);
approx(giniCoefficient([0, 0, 0, 10]), 0.75);
approx(giniCoefficient([1, 2, 3, 4]), 0.25);
const pts = lorenzPoints([1, 3]);
approx(pts[0][1], 0.25); approx(pts[1][1], 1);
});
