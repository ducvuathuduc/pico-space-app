import test from 'node:test'; import assert from 'node:assert/strict';
import {easeOutCubic,easeInOutQuad,easeOutBack,tweenValue} from '../src/core/easing.js';
test('easings pin endpoints and clamp overshoot',()=>{
  for(const f of [easeOutCubic,easeInOutQuad]){assert.equal(f(0),0);assert.equal(f(1),1);assert.equal(f(2),1);assert.equal(f(-1),0);}
  assert.ok(easeOutBack(.8)>1); assert.equal(easeOutBack(1),1);});
test('tween interpolates and snaps on zero duration',()=>{
  assert.equal(tweenValue(0,10,0,100),0); assert.equal(tweenValue(0,10,100,100),10);
  assert.equal(tweenValue(5,9,10,0),9); assert.ok(tweenValue(0,10,50,100)>5);});
