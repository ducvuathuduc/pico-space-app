import test from 'node:test'; import assert from 'node:assert/strict';
import { DEFAULT_SETTINGS, validateSettings, parseSettings, serializeSettings } from '../src/core/settings.js';
test('defaults fill gaps; values clamped/snapped; junk dropped', () => {
  assert.deepEqual(validateSettings(), { ...DEFAULT_SETTINGS });
  const s = validateSettings({ textScale: 9, snapTurnDeg: 44, language: 'fr', reducedMotion: 'yes', junk: 1 });
  assert.equal(s.textScale, 1.6); assert.equal(s.snapTurnDeg, 45);
  assert.equal(s.language, 'en'); assert.equal(s.reducedMotion, false); assert.equal('junk' in s, false);
});
test('round-trip; corrupt storage falls back to defaults', () => {
  const s = validateSettings({ reducedMotion: true, language: 'vi' });
  assert.deepEqual(parseSettings(serializeSettings(s)), s);
  assert.deepEqual(parseSettings('{broken'), { ...DEFAULT_SETTINGS });
});
