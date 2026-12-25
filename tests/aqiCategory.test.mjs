import test from 'node:test'; import assert from 'node:assert/strict';
import {aqiCategory,aqiAdvice} from '../src/core/aqiCategory.js';
test('aqiCategory',()=>{assert.equal(aqiCategory(42),'Good');assert.equal(aqiCategory(120),'USG');assert.equal(aqiCategory(350),'Hazardous');assert.equal(aqiAdvice(80),'Outdoor activity OK');});
