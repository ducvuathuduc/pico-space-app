import test from 'node:test'; import assert from 'node:assert/strict';
import { createBreakReminder } from '../src/core/breakReminder.js';
test('breakReminder prompts, snoozes and resets', () => {
  const r = createBreakReminder({intervalMs: 1000, snoozeMs: 200});
  r.recordActive(400);
  assert.equal(r.due(), false); assert.equal(r.remainingMs(), 600);
  assert.ok(Math.abs(r.progress() - 0.4) < 1e-9);
  r.recordActive(600);
  assert.equal(r.due(), true);
  r.snooze();
  assert.equal(r.due(), false); assert.equal(r.remainingMs(), 200);
  r.recordActive(200); assert.equal(r.due(), true);
  r.takeBreak();
  assert.equal(r.due(), false); assert.equal(r.remainingMs(), 1000);
});
