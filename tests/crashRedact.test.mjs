import test from 'node:test'; import assert from 'node:assert/strict';
import { redact } from '../src/core/crashRedact.js';
test('scrubs email phone token', () => {
  const out = redact('mail a@b.com call 0702543138 key abcdefghijklmnopqrstuvwxyz');
  assert.ok(!out.includes('a@b.com')); assert.ok(!out.includes('0702543138'));
  assert.ok(out.includes('[token]'));
});
