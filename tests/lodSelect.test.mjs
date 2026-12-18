import test from 'node:test';import assert from 'node:assert/strict';
import {lodForDistance,lodWithHysteresis} from '../src/core/lodSelect.js';
test('lod bands and hysteresis',()=>{
 assert.equal(lodForDistance(2),0);assert.equal(lodForDistance(8),1);
 assert.equal(lodForDistance(30),3);assert.equal(lodForDistance(-1),3);
 assert.equal(lodWithHysteresis(6.4,0),0);assert.equal(lodWithHysteresis(7,0),1);
 assert.equal(lodWithHysteresis(5.6,1),1);assert.equal(lodWithHysteresis(5,1),0);});
