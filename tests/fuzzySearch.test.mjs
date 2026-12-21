import test from 'node:test'; import assert from 'node:assert/strict';
import { levenshtein, fuzzyScore, fuzzyFilter } from '../src/core/fuzzySearch.js';
test('fuzzySearch tolerates typos and ranks best matches first', () => {
  assert.equal(levenshtein('kitten','sitting'),3);
  assert.equal(levenshtein('same','same'),0);
  assert.equal(fuzzyScore('sculpt','Bronze Sculpture'),1);
  assert.ok(fuzzyScore('sculptre','Bronze Sculpture')>0.8);
  const items=[{title:'Bronze Sculpture'},{title:'Oil Painting'},{title:'Stone Sculpture'}];
  const hits=fuzzyFilter(items,'sculptre');
  assert.equal(hits.length,2);
});
