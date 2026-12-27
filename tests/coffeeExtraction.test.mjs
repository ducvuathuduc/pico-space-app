import test from 'node:test'; import assert from 'node:assert/strict';
import { brewRatio, extractionYield, strengthCategory, extractionCategory } from '../src/core/coffeeExtraction.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('coffeeExtraction', () => {
  approx(brewRatio(250, 15), 16.67, 0.01);
  approx(extractionYield(1.35, 220, 15), 19.8, 0.01);
  assert.equal(strengthCategory(1.3), 'ideal');
  assert.equal(strengthCategory(1.0), 'weak');
  assert.equal(extractionCategory(20), 'ideal');
  assert.equal(extractionCategory(16), 'under');
});
