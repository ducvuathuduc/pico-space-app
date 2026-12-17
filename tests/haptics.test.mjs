import test from 'node:test'; import assert from 'node:assert/strict';
import {pulsePattern,proximityIntensity,patternDuration} from '../src/core/haptics.js';
test('patterns are copies, intensity falls off, duration sums',()=>{
  const p=pulsePattern('select'); p[0].intensity=0;
  assert.equal(pulsePattern('select')[0].intensity,.6);
  assert.equal(patternDuration(pulsePattern('hover')),15);
  assert.equal(proximityIntensity(.5),1); assert.equal(proximityIntensity(3),0);
  assert.ok(proximityIntensity(1.9)>.4&&proximityIntensity(1.9)<.6);
  assert.throws(()=>pulsePattern('nope'));});
