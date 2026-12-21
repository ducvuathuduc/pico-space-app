import test from 'node:test'; import assert from 'node:assert/strict';
import { estimateSessionMinutes, projectedPercent, batteryWarning } from '../src/core/batteryDrain.js';
test('batteryDrain estimates session length and warns for long tours', () => {
  assert.equal(estimateSessionMinutes(50,25),120);
  assert.equal(estimateSessionMinutes(50,0),Infinity);
  assert.equal(projectedPercent(80,20,60),60);
  assert.equal(projectedPercent(10,20,60),0);
  assert.equal(batteryWarning(40,60,30),true);
  assert.equal(batteryWarning(90,60,20),false);
});
