import test from 'node:test';import assert from 'node:assert/strict';
import {comfortScore,comfortLabel} from '../src/core/comfortScore.js';
test('ideal is 100, penalties stack, floor at zero',()=>{
 assert.equal(comfortScore({}),100);assert.equal(comfortLabel(100),'comfortable');
 assert.ok(comfortScore({fps:45})<65);assert.ok(comfortScore({turnRateDeg:145})<85);
 assert.equal(comfortScore({fps:10,turnRateDeg:500,accel:20}),0);
 assert.equal(comfortLabel(10),'uncomfortable');});
