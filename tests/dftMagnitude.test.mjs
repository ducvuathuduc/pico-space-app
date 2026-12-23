import test from 'node:test'; import assert from 'node:assert/strict';
import {dftMagnitudes,dominantBin} from '../src/core/dftMagnitude.js';
test('dftMagnitude',()=>{const dc=[1,1,1,1];assert.equal(dftMagnitudes(dc)[0],1);
const nyq=[1,-1,1,-1];assert.equal(dominantBin(nyq),2);
assert.ok(Math.abs(dftMagnitudes(nyq)[2]-1)<1e-12);});
