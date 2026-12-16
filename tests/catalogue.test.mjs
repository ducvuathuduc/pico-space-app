import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CATALOGUE, EXHIBITS, EXHIBIT_COUNT } from '../src/core/catalogueData.js';
import { validateCatalogue, catalogueToJSON, exhibitById } from '../src/core/catalogue.js';

const clone = () => JSON.parse(JSON.stringify(CATALOGUE));

test('shipped catalogue passes schema v1 validation', () => {
  const { ok, errors } = validateCatalogue(CATALOGUE);
  assert.deepEqual(errors, []);
  assert.equal(ok, true);
  assert.equal(EXHIBITS.length, EXHIBIT_COUNT);
  assert.equal(EXHIBITS.length, 6);
});

test('every exhibit is a composite (halo + satellites + shards + inner core)', () => {
  for (const e of EXHIBITS) {
    assert.ok(e.composition.satellites >= 5, e.id);
    assert.ok(e.composition.shards >= 6, e.id);
    assert.ok(e.composition.haloRadius > 0.5, e.id);
    assert.ok(e.composition.innerCoreScale > 0, e.id);
  }
});

test('validator catches duplicate ids, bad geometry, bad colours', () => {
  const dup = clone();
  dup.exhibits[1].id = dup.exhibits[0].id;
  dup.exhibits[1].unity.interactableId = dup.exhibits[0].id;
  assert.equal(validateCatalogue(dup).ok, false);

  const geo = clone();
  geo.exhibits[0].geometry = 'teapot';
  assert.match(validateCatalogue(geo).errors.join(), /not allowed/);

  const col = clone();
  col.exhibits[0].color = 'skyblue';
  assert.equal(validateCatalogue(col).ok, false);
});

test('validator catches out-of-range material/composition/layout values', () => {
  const bad = clone();
  bad.exhibits[0].material.roughness = 1.5;
  bad.exhibits[1].composition.satellites = 99;
  bad.exhibits[2].layout.exhibitHeight = 0.5; // below pedestal top
  bad.gallery.ringRadius = 99;
  const { ok, errors } = validateCatalogue(bad);
  assert.equal(ok, false);
  assert.ok(errors.length >= 4, errors.join('; '));
});

test('validator enforces the Unity + Spatial SDK 1:1 mapping contract', () => {
  const bad = clone();
  bad.exhibits[0].unity.prefab = 'Somewhere/Else';
  bad.exhibits[1].unity.interactableId = 'mismatch';
  bad.exhibits[2].spatialSdk.components = ['Transform'];
  const { ok, errors } = validateCatalogue(bad);
  assert.equal(ok, false);
  assert.ok(errors.some((e) => e.includes('unity.prefab')));
  assert.ok(errors.some((e) => e.includes('interactableId')));
  assert.ok(errors.some((e) => e.includes('ExhibitInteractable')));
});

test('exported JSON files are byte-identical to the source catalogue', () => {
  const expected = catalogueToJSON();
  for (const rel of ['../catalogue/exhibits.json', '../unity/Assets/PicoSpace/Resources/exhibits.json']) {
    const actual = readFileSync(new URL(rel, import.meta.url), 'utf8');
    assert.equal(actual, expected, `${rel} is stale — run npm run export:catalogue`);
    const parsed = JSON.parse(actual);
    assert.equal(validateCatalogue(parsed).ok, true);
  }
});

test('catalogueToJSON refuses to export an invalid catalogue', () => {
  const bad = clone();
  bad.schemaVersion = 999;
  assert.throws(() => catalogueToJSON(bad), /invalid catalogue/);
});

test('exhibitById finds exhibits and returns null for unknown ids', () => {
  assert.equal(exhibitById('torus-knot').title, 'Torus Knot');
  assert.equal(exhibitById('nope'), null);
});
