import test from 'node:test';
import assert from 'node:assert/strict';
// Back-compat shim (src/gallery.js) must keep exposing the catalogue.
import { EXHIBITS, ALLOWED_GEOMETRIES, EXHIBIT_COUNT } from '../src/gallery.js';
import { EXHIBITS as CORE_EXHIBITS } from '../src/core/catalogueData.js';

test('gallery shim exposes the same 6 exhibits as the core catalogue', () => {
  assert.equal(EXHIBITS, CORE_EXHIBITS);
  assert.equal(EXHIBITS.length, EXHIBIT_COUNT);
  assert.equal(EXHIBITS.length, 6);
  for (const e of EXHIBITS) assert.ok(ALLOWED_GEOMETRIES.has(e.geometry), e.id);
});
