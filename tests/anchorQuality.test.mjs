import test from 'node:test'; import assert from 'node:assert/strict';
import{anchorGrade}from'../src/core/anchorQuality.js';
test('anchorQuality',()=>{assert.equal(anchorGrade(0.9),'excellent');assert.equal(anchorGrade(0.1),'lost');});
