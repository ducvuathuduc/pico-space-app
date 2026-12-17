import test from 'node:test'; import assert from 'node:assert/strict';
import {createFpsMonitor} from '../src/core/fpsMonitor.js';
test('rolling fps, worst frame, jank and smoothness gate',()=>{
  const m=createFpsMonitor({targetFps:72});
  for(let i=0;i<20;i++)m.push(1000/72);
  assert.ok(Math.abs(m.averageFps()-72)<.01); assert.ok(m.isSmooth());
  m.push(100); assert.equal(m.worstFrameMs(),100); assert.equal(m.jankCount(),1);
  m.reset(); assert.equal(m.averageFps(),0); m.push(-1);
  assert.equal(m.sampleCount,0);});
