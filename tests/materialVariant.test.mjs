import test from 'node:test'; import assert from 'node:assert/strict';
import { materialFor } from '../src/core/materialVariant.js';
test('tier picks material cost', () => {
  assert.equal(materialFor('high', { color: 1 }).type, 'physical');
  assert.equal(materialFor('low', { color: 1 }).type, 'lambert');
  assert.equal(materialFor('medium', { color: 1 }).color, 1);
});
