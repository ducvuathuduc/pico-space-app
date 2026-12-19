import test from 'node:test'; import assert from 'node:assert/strict';
import { parseQrPayload, qrPayload } from '../src/core/qrPayload.js';
test('round trip and rejects junk', () => {
  assert.deepEqual(parseQrPayload(qrPayload('bronze-vase')), { exhibitId: 'bronze-vase' });
  assert.equal(parseQrPayload('https://example.com/x'), null);
  assert.equal(parseQrPayload('picospace://exhibit/'), null);
});
