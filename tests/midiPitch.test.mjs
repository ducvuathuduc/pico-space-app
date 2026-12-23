import test from 'node:test'; import assert from 'node:assert/strict';
import {midiToFrequency,frequencyToMidi,centsBetween} from '../src/core/midiPitch.js';
test('midiPitch',()=>{assert.equal(midiToFrequency(69),440);
assert.equal(midiToFrequency(81),880);assert.equal(frequencyToMidi(440),69);
assert.ok(Math.abs(centsBetween(440,880)-1200)<1e-9);});
