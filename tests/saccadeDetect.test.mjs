import test from 'node:test'; import assert from 'node:assert/strict';
import { classifyEyeMovement, fixationRate } from '../src/core/saccadeDetect.js';
test('saccadeDetect separates fixation, pursuit and saccade by velocity', () => {
  assert.equal(classifyEyeMovement(10,250),'fixation');
  assert.equal(classifyEyeMovement(10,50),'glance');
  assert.equal(classifyEyeMovement(60,200),'pursuit');
  assert.equal(classifyEyeMovement(400,40),'saccade');
  assert.equal(fixationRate(['fixation','saccade','fixation','pursuit']),0.5);
  assert.equal(fixationRate([]),0);
});
