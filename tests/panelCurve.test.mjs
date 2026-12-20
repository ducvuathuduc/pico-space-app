import test from 'node:test'; import assert from 'node:assert/strict';
import{segmentAngle}from'../src/core/panelCurve.js';
test('panelCurve',()=>{assert.ok(Math.abs(segmentAngle(2,2,4)-0.25)<1e-9);});
