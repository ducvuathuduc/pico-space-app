import test from 'node:test'; import assert from 'node:assert/strict';
import { selectAnisotropy } from '../src/core/anisotropySelect.js';
test('anisotropySelect grows with grazing angle and respects caps', () => {
  assert.equal(selectAnisotropy(0,16),1);
  assert.equal(selectAnisotropy(60,16),2);
  assert.equal(selectAnisotropy(80,16),4);
  assert.equal(selectAnisotropy(89,16),16);
  assert.equal(selectAnisotropy(89,4),4);
  assert.equal(selectAnisotropy(89,16,2),2);
});
