import test from 'node:test'; import assert from 'node:assert/strict';
import { createUnionFind } from '../src/core/unionFind.js';
test('unionFind merges sets and reports groups', () => {
  const uf = createUnionFind();
  assert.equal(uf.union('a', 'b'), true);
  assert.equal(uf.union('b', 'c'), true);
  assert.equal(uf.union('a', 'c'), false);
  assert.equal(uf.connected('a', 'c'), true);
  assert.equal(uf.connected('a', 'z'), false);
  const groups = uf.groups().map((g) => g.sort().join(',')).sort();
  assert.deepEqual(groups, ['a,b,c', 'z']);
});
