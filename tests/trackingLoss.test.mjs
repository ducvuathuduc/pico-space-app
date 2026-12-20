import test from 'node:test'; import assert from 'node:assert/strict';
import{trackingAction}from'../src/core/trackingLoss.js';
test('trackingLoss',()=>{assert.equal(trackingAction(100),'hold');assert.equal(trackingAction(2000),'recenter');});
