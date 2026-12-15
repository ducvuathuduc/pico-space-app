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

import { QUALITY, pixelRatioFor } from '../src/quality.js';

test('pixel ratio is capped for sharpness without fill-rate waste', () => {
  assert.equal(pixelRatioFor(1), 1);
  assert.equal(pixelRatioFor(1.5), 1.5);
  assert.equal(pixelRatioFor(3), QUALITY.maxPixelRatio);
  assert.equal(pixelRatioFor(0), 1);
  assert.equal(pixelRatioFor(Number.NaN), 1);
});

test('quality settings stay in sane ranges', () => {
  assert.ok(QUALITY.xrFramebufferScale >= 1 && QUALITY.xrFramebufferScale <= 1.5);
  assert.ok(QUALITY.xrFoveation >= 0 && QUALITY.xrFoveation <= 1);
  assert.ok(QUALITY.bloom.threshold > 0.5);
});
