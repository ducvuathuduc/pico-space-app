import test from 'node:test';import assert from 'node:assert/strict';
import {createPinchDetector} from '../src/core/pinchDetect.js';
test('pinch starts, holds through band, ends',()=>{
 const p=createPinchDetector();
 assert.equal(p.update(0.05),null);assert.equal(p.update(0.015),'pinch-start');
 assert.equal(p.update(0.03),null);assert.equal(p.pinching,true);
 assert.equal(p.update(0.04),'pinch-end');assert.equal(p.pinching,false);});
