import test from 'node:test'; import assert from 'node:assert/strict';
import { resolveConflict, mergeRecords } from '../src/core/syncConflict.js';
test('newer wins, tie keeps local', () => {
  assert.equal(resolveConflict({id:'a',updatedAt:5},{id:'a',updatedAt:9}).updatedAt, 9);
  assert.equal(resolveConflict({id:'a',updatedAt:9,v:'L'},{id:'a',updatedAt:9,v:'R'}).v, 'L');
  assert.equal(mergeRecords([{id:'a',updatedAt:1}],[{id:'b',updatedAt:1}]).length, 2);
});
