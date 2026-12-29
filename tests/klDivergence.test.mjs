import test from 'node:test'; import assert from 'node:assert/strict';
import { klDivergence, jensenShannonDivergence, crossEntropyNats } from '../src/core/klDivergence.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('klDivergence', () => {
approx(klDivergence([0.5, 0.5], [0.5, 0.5]), 0, 1e-12);
approx(klDivergence([0.5, 0.5], [0.25, 0.75]), 0.14384, 1e-5);
approx(jensenShannonDivergence([1, 0], [0, 1]), Math.LN2, 1e-12);
approx(jensenShannonDivergence([0.3, 0.7], [0.3, 0.7]), 0, 1e-12);
approx(crossEntropyNats([1, 0], [0.8, 0.2]), -Math.log(0.8), 1e-12);
});
