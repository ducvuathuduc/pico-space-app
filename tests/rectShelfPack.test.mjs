import test from 'node:test'; import assert from 'node:assert/strict';
import { shelfPack } from '../src/core/rectShelfPack.js';
test('shelfPack wraps rows, reports height and oversized items', () => {
  const r = shelfPack([
    { id: 'a', w: 6, h: 2 }, { id: 'b', w: 6, h: 3 }, { id: 'c', w: 4, h: 1 }], 10);
  assert.deepEqual(r.placements, [
    { id: 'a', x: 0, y: 0 }, { id: 'b', x: 0, y: 2 }, { id: 'c', x: 6, y: 2 }]);
  assert.equal(r.totalHeight, 5);
  assert.ok(Math.abs(r.utilization - 0.68) < 1e-12);
  const over = shelfPack([{ id: 'x', w: 20, h: 1 }], 10);
  assert.deepEqual(over.unplaced, ['x']); assert.equal(over.totalHeight, 0);
});
