import test from 'node:test'; import assert from 'node:assert/strict';
import { validateProfile, canAddProfile } from '../src/core/visitorProfiles.js';
test('profile rules', () => {
  assert.equal(validateProfile({ name: 'Hy', language: 'vi' }).ok, true);
  assert.equal(validateProfile({ name: '', language: 'fr' }).ok, false);
  assert.equal(canAddProfile([1,2,3,4,5]), false);
});
