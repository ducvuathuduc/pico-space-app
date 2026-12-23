import test from 'node:test'; import assert from 'node:assert/strict';
import {adsrValue} from '../src/core/adsrEnvelope.js';
test('adsrEnvelope',()=>{const e={attack:0.1,decay:0.1,sustain:0.6,release:0.2,noteOff:1};
assert.equal(adsrValue(0.05,e),0.5);assert.equal(adsrValue(0.1,e),1);
assert.ok(Math.abs(adsrValue(0.2,e)-0.6)<1e-12);assert.equal(adsrValue(0.5,e),0.6);
assert.ok(Math.abs(adsrValue(1.1,e)-0.3)<1e-12);assert.equal(adsrValue(2,e),0);});
