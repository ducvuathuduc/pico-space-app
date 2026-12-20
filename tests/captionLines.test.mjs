import test from 'node:test'; import assert from 'node:assert/strict';
import{captionLines}from'../src/core/captionLines.js';
test('captionLines',()=>{assert.equal(captionLines('hi'),1);assert.equal(captionLines('x'.repeat(100)),3);});
