import test from 'node:test'; import assert from 'node:assert/strict';
import{drawCallStatus}from'../src/core/drawCallBudget.js';
test('drawCallBudget',()=>{assert.equal(drawCallStatus(100),'ok');assert.equal(drawCallStatus(200),'warn');assert.equal(drawCallStatus(300),'over');});
