import test from 'node:test'; import assert from 'node:assert/strict';
import {resampleLinear,durationSeconds,samplesForDuration} from '../src/core/audioResample.js';
test('audioResample',()=>{assert.deepEqual(resampleLinear([0,1],1,2),[0,0.5,1,1]);
assert.deepEqual(resampleLinear([0,0.5,1],2,1),[0,1]);
assert.equal(resampleLinear(new Array(44100).fill(0),44100,16000).length,16000);
assert.equal(durationSeconds(16000,16000),1);assert.equal(samplesForDuration(1.5,16000),24000);});
