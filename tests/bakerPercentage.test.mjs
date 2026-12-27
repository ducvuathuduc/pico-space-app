import test from 'node:test'; import assert from 'node:assert/strict';
import { hydrationPercent, ingredientGrams, totalDoughGrams, flourForDough } from '../src/core/bakerPercentage.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bakerPercentage', () => {
  approx(hydrationPercent(350, 500), 70, 1e-9);
  approx(ingredientGrams(500, 2), 10, 1e-9);
  approx(totalDoughGrams(500, [70, 2, 1]), 865, 1e-9);
  approx(flourForDough(865, [70, 2, 1]), 500, 1e-9);
});
