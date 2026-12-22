import test from 'node:test'; import assert from 'node:assert/strict';
import { topologicalSort } from '../src/core/topologicalSort.js';
test('topologicalSort orders prerequisites first and flags cycles', () => {
  const { order, cycle } = topologicalSort({ scene: ['textures', 'meshes'], meshes: ['textures'], textures: [] });
  assert.deepEqual(order, ['textures', 'meshes', 'scene']);
  assert.deepEqual(cycle, []);
  const cyclic = topologicalSort({ a: ['b'], b: ['a'], c: [] });
  assert.deepEqual(cyclic.order, ['c']);
  assert.deepEqual(cyclic.cycle, ['a', 'b']);
});
