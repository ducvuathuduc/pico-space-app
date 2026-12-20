import test from 'node:test'; import assert from 'node:assert/strict';
import{angularSizeDeg}from'../src/core/textAngularSize.js';
test('textAngularSize',()=>{assert.ok(angularSizeDeg(0.02,1)>1&&angularSizeDeg(0.02,1)<1.2);assert.ok(angularSizeDeg(0.02,2)<angularSizeDeg(0.02,1));});
