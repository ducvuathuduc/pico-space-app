import test from 'node:test'; import assert from 'node:assert/strict';
import {dogToHuman} from '../src/core/dogAgeYears.js';
test('dogAgeYears',()=>{assert.equal(dogToHuman(1),15);assert.equal(dogToHuman(2),24);assert.equal(dogToHuman(5),39);assert.equal(dogToHuman(0),0);});
