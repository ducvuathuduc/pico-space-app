import test from 'node:test'; import assert from 'node:assert/strict';
import { formatVnd, formatCompact } from '../src/core/priceFormat.js';
test('priceFormat renders VND grouping and compact counts', () => {
  assert.equal(formatVnd(1500000),'1.500.000₫');
  assert.equal(formatVnd(999),'999₫');
  assert.equal(formatVnd(-25000),'-25.000₫');
  assert.equal(formatCompact(999),'999');
  assert.equal(formatCompact(1500),'1.5K');
  assert.equal(formatCompact(2000000),'2M');
});
