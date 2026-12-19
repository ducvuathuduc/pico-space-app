import test from 'node:test'; import assert from 'node:assert/strict';
import { anchorOpacity } from '../src/core/anchorFade.js';
test('linear fade between near and far', () => {
  assert.equal(anchorOpacity(1), 1); assert.equal(anchorOpacity(6), 0);
  assert.equal(anchorOpacity(3.75), 0.5);
});
