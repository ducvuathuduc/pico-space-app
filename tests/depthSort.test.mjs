import test from 'node:test'; import assert from 'node:assert/strict';
import { sortTransparent } from '../src/core/depthSort.js';
test('farthest first, input untouched', () => {
  const objs = [{id:'near',x:0,y:0,z:-1},{id:'far',x:0,y:0,z:-9}];
  assert.deepEqual(sortTransparent(objs, {x:0,y:0,z:0}).map(o => o.id), ['far', 'near']);
  assert.equal(objs[0].id, 'near');
});
