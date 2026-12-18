import test from 'node:test';import assert from 'node:assert/strict';
import {countdownParts,formatCountdown} from '../src/core/countdown.js';
test('parts, format, started state',()=>{
 const t=1000*(2*86400+3*3600+4*60+5);
 assert.deepEqual(countdownParts(0,t),{started:false,days:2,hours:3,minutes:4,seconds:5});
 assert.equal(formatCountdown(0,t),'2d 03:04:05');
 assert.equal(formatCountdown(0,61000),'00:01:01');assert.equal(formatCountdown(10,5),'started');});
