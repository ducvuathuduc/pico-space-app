import test from 'node:test'; import assert from 'node:assert/strict';
import { createFavourites, parseFavourites } from '../src/core/favourites.js';
test('toggle/add/remove/has with insertion order', () => {
  const f = createFavourites(['torus']);
  assert.equal(f.toggle('cone'), true); assert.equal(f.toggle('torus'), false);
  assert.deepEqual(f.list(), ['cone']); assert.equal(f.size, 1);
});
test('serialise round-trips; parse drops unknown/corrupt entries', () => {
  const f = createFavourites(['a','b']);
  assert.deepEqual(parseFavourites(f.serialize(), ['a','b']).list(), ['a','b']);
  assert.deepEqual(parseFavourites('["a","ghost",3]', ['a']).list(), ['a']);
  assert.deepEqual(parseFavourites('not json').list(), []);
  assert.deepEqual(parseFavourites(null).list(), []);
});
