import test from 'node:test'; import assert from 'node:assert/strict';
import { printInches, printCm, dpiForPrint, megapixels, pixelsForPrint } from '../src/core/printSizeDpi.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('printSizeDpi', () => {
  approx(printInches(6000, 300), 20, 1e-9);
  approx(printCm(6000, 300), 50.8, 0.01);
  approx(dpiForPrint(6000, 20), 300, 1e-9);
  approx(megapixels(6000, 4000), 24, 1e-9);
  assert.equal(pixelsForPrint(10, 300), 3000);
});
