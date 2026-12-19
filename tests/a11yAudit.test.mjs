import test from 'node:test'; import assert from 'node:assert/strict';
import { auditScore } from '../src/core/a11yAudit.js';
test('score and missing list', () => {
  const r = auditScore({ captions: true, snapTurn: true });
  assert.equal(r.passed, 2); assert.ok(r.missing.includes('seatedMode'));
  assert.equal(auditScore({}).score, 0);
});
