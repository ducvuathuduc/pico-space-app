import test from 'node:test'; import assert from 'node:assert/strict';
import { EXHIBITS } from '../src/core/catalogueData.js';
import { filterExhibits, geometryFacets } from '../src/core/filter.js';
test('filters by geometry, metalness and flat shading', () => {
  assert.deepEqual(filterExhibits(EXHIBITS, { geometries: ['torus','cone'] }).map(e=>e.id), ['cone','torus']);
  assert.ok(filterExhibits(EXHIBITS, { minMetalness: 0.8 }).every(e => e.material.metalness >= 0.8));
  assert.ok(filterExhibits(EXHIBITS, { flatShading: true }).length >= 3);
  assert.equal(filterExhibits(EXHIBITS).length, EXHIBITS.length);
});
test('geometry facets count every exhibit once', () => {
  assert.equal(geometryFacets(EXHIBITS).reduce((n,x)=>n+x.count,0), EXHIBITS.length);
});
