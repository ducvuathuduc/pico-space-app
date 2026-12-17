import test from 'node:test'; import assert from 'node:assert/strict';
import { EXHIBITS } from '../src/core/catalogueData.js';
import { parseHex, contrastRatio, readableTextOn, meetsWcagAA } from '../src/core/color.js';
test('hex parsing; black/white contrast is 21:1', () => {
  assert.deepEqual(parseHex('#38bdf8'), { r: 56, g: 189, b: 248 });
  assert.ok(Math.abs(contrastRatio('#000000','#ffffff') - 21) < 0.01);
  assert.throws(() => parseHex('blue'));
});
test('every catalogue accent gets AA large-text readable text', () => {
  for (const e of EXHIBITS) assert.ok(meetsWcagAA(readableTextOn(e.accent), e.accent, true), e.id);
});
