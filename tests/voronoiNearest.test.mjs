import test from 'node:test'; import assert from 'node:assert/strict';
import { nearestZone } from '../src/core/voronoiNearest.js';
test('nearestZone reports margin and border confidence', () => {
  const sites = [{ id: 'a', x: 0, y: 0 }, { id: 'b', x: 10, y: 0 }];
  const near = nearestZone(sites, [1, 0]);
  assert.equal(near.id, 'a'); assert.equal(near.distance, 1);
  assert.equal(near.margin, 8); assert.equal(near.confident, true);
  const border = nearestZone(sites, [5, 0]);
  assert.equal(border.margin, 0); assert.equal(border.confident, false);
  assert.equal(nearestZone([], [0, 0]), null);
});
