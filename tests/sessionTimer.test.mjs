import test from 'node:test'; import assert from 'node:assert/strict';
import {createSessionTimer,formatDuration} from '../src/core/sessionTimer.js';
test('timer excludes paused time; format mm:ss',()=>{
  let t=1000; const timer=createSessionTimer(()=>t);
  timer.start(); t=4000; timer.pause(); t=9000;
  assert.equal(timer.elapsedMs(),3000); timer.resume(); t=10000;
  assert.equal(timer.elapsedMs(),4000); assert.equal(formatDuration(65000),'01:05');
  assert.equal(formatDuration(-5),'00:00');});
