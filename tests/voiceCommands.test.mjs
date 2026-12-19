import test from 'node:test'; import assert from 'node:assert/strict';
import { matchCommand } from '../src/core/voiceCommands.js';
test('matches known, rejects unsure/unknown', () => {
  assert.equal(matchCommand('Next exhibit.', 0.9), 'next');
  assert.equal(matchCommand('next exhibit', 0.4), null);
  assert.equal(matchCommand('open the pod bay doors', 0.99), null);
});
