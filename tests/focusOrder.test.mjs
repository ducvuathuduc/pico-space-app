import test from 'node:test'; import assert from 'node:assert/strict';
import { spatialFocusOrder } from '../src/core/focusOrder.js';
test('focusOrder reads rows top-to-bottom, left-to-right', () => {
  const items = [
    { id: 'b2', x: 100, y: 60, w: 80, h: 20 },
    { id: 'a2', x: 100, y: 0, w: 80, h: 20 },
    { id: 'b1', x: 0, y: 64, w: 80, h: 20 },
    { id: 'a1', x: 0, y: 4, w: 80, h: 20 },
  ];
  assert.deepEqual(spatialFocusOrder(items), ['a1', 'a2', 'b1', 'b2']);
  assert.deepEqual(spatialFocusOrder([]), []);
});
