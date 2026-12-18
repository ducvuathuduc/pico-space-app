import test from 'node:test';import assert from 'node:assert/strict';
import {batteryStatus,estimateMinutes} from '../src/core/batteryLevel.js';
test('levels, warning, estimate, unknown',()=>{
 assert.equal(batteryStatus(5).level,'critical');assert.equal(batteryStatus(20).warn,true);
 assert.equal(batteryStatus(80).level,'good');assert.equal(batteryStatus(NaN).level,'unknown');
 assert.equal(estimateMinutes(50),75);assert.equal(estimateMinutes(NaN),null);
 assert.equal(batteryStatus(140).percent,100);});
