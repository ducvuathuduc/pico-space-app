import test from 'node:test'; import assert from 'node:assert/strict';
import {textScaleForDistance,panelWidthForText,isReadable} from '../src/core/readability.js';
test('text scale clamps; panel width follows longest line; arcmin gate',()=>{
  assert.equal(textScaleForDistance(2),1); assert.equal(textScaleForDistance(10),2);
  assert.equal(textScaleForDistance(.5),.8);
  assert.ok(panelWidthForText('short\n'+'x'.repeat(20))>panelWidthForText('hi'));
  assert.ok(isReadable(2,.05)); assert.equal(isReadable(5,.01),false);});
