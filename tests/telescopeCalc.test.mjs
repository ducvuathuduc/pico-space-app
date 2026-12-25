import test from 'node:test'; import assert from 'node:assert/strict';
import {magnification,focalRatio,maxUsefulMag} from '../src/core/telescopeCalc.js';
test('telescopeCalc',()=>{assert.equal(magnification(1000,25),40);assert.equal(focalRatio(1000,200),5);assert.equal(maxUsefulMag(200),400);});
