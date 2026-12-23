import test from 'node:test'; import assert from 'node:assert/strict';
import {dopplerFrequency,dopplerCents} from '../src/core/dopplerShift.js';
test('dopplerShift',()=>{assert.equal(dopplerFrequency(343,0),343);
assert.ok(Math.abs(dopplerFrequency(300,34.3)-300*343/308.7)<1e-9);
assert.ok(dopplerCents(440,10)>0);assert.ok(dopplerCents(440,-10)<0);});
