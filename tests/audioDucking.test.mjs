import test from 'node:test'; import assert from 'node:assert/strict';
import { dbToGain, duckedVolume, rampVolume } from '../src/core/audioDucking.js';
test('audioDucking converts dB, ducks under narration and ramps smoothly', () => {
  assert.ok(Math.abs(dbToGain(0)-1)<1e-9);
  assert.ok(Math.abs(dbToGain(-20)-0.1)<1e-9);
  assert.equal(duckedVolume(0.8,false),0.8);
  assert.ok(Math.abs(duckedVolume(1,true,-20)-0.1)<1e-9);
  assert.equal(rampVolume(0.1,0.8,0.1,2),0.30000000000000004);
  assert.equal(rampVolume(0.79,0.8,1,2),0.8);
});
