import test from 'node:test';
import assert from 'node:assert/strict';
import { EXHIBITS, ALLOWED_GEOMETRIES, EXHIBIT_COUNT } from '../src/gallery.js';

test('gallery has exactly 6 exhibits', () => {
  assert.equal(EXHIBITS.length, EXHIBIT_COUNT);
  assert.equal(EXHIBITS.length, 6);
});

test('exhibit ids are unique and non-empty', () => {
  const ids = EXHIBITS.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(id.length > 0);
});

test('every exhibit has a title, description, allowed geometry and a hex colour', () => {
  for (const e of EXHIBITS) {
    assert.ok(e.title.length > 0, e.id);
    assert.ok(e.description.length > 0, e.id);
    assert.ok(ALLOWED_GEOMETRIES.has(e.geometry), `${e.id}: ${e.geometry}`);
    assert.match(e.color, /^#[0-9a-f]{6}$/i, e.id);
  }
});
