import test from 'node:test'; import assert from 'node:assert/strict';
import{jitterMs}from'../src/core/framePacing.js';
test('framePacing',()=>{assert.equal(jitterMs([16,16,16]),0);assert.ok(jitterMs([10,22])>0);});
