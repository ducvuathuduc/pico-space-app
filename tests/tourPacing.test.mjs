import test from 'node:test'; import assert from 'node:assert/strict';
import{stopSeconds}from'../src/core/tourPacing.js';
test('tourPacing',()=>{assert.equal(stopSeconds(150),60);assert.equal(stopSeconds(5),8);});
