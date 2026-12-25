import test from 'node:test'; import assert from 'node:assert/strict';
import {occupancy,adr,revpar} from '../src/core/hotelRevpar.js';
test('hotelRevpar',()=>{assert.equal(occupancy(80,100),80);assert.equal(adr(8000,80),100);assert.equal(revpar(8000,100),80);});
