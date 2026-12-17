import test from 'node:test'; import assert from 'node:assert/strict';
import { t, supportedLanguages, STRINGS } from '../src/core/i18n.js';
test('vi strings resolve and unknown language/key fall back safely', () => {
  assert.equal(t('vi', 'favourite'), 'Yêu thích');
  assert.equal(t('fr', 'tour'), STRINGS.en.tour);
  assert.equal(t('vi', 'missing-key'), 'missing-key');
});
test('every language defines the same keys', () => {
  const keys = Object.keys(STRINGS.en).sort();
  for (const lang of supportedLanguages()) assert.deepEqual(Object.keys(STRINGS[lang]).sort(), keys);
});
