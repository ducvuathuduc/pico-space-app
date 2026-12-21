import test from 'node:test'; import assert from 'node:assert/strict';
import { createVoiceActivity, rmsLevel } from '../src/core/voiceActivity.js';
test('voiceActivity triggers on speech and hangs over short dips', () => {
  const vad=createVoiceActivity({threshold:0.1,hangoverFrames:2});
  assert.equal(vad.update(0.01),false);
  assert.equal(vad.update(0.5),true);
  assert.equal(vad.update(0.01),true);  // hangover 1
  assert.equal(vad.update(0.01),true);  // hangover 2
  assert.equal(vad.update(0.01),false); // hangover exhausted
  assert.ok(Math.abs(rmsLevel([1,-1,1,-1])-1)<1e-9);
  assert.equal(rmsLevel([]),0);
});
