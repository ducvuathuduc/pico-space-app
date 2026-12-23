import test from 'node:test'; import assert from 'node:assert/strict';
import {waveformSample} from '../src/core/waveform.js';
test('waveform',()=>{assert.equal(waveformSample('sine',0),0);
assert.ok(Math.abs(waveformSample('sine',0.25)-1)<1e-12);
assert.equal(waveformSample('square',0.25),1);assert.equal(waveformSample('square',0.75),-1);
assert.equal(waveformSample('triangle',0.25),0);assert.equal(waveformSample('sawtooth',0.5),0);});
