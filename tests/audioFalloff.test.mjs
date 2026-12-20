import test from 'node:test'; import assert from 'node:assert/strict';
import{audioGain}from'../src/core/audioFalloff.js';
test('audioFalloff',()=>{assert.equal(audioGain(0.5),1);assert.equal(audioGain(2),0.5);assert.equal(audioGain(20),0);});
