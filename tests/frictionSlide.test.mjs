import test from 'node:test'; import assert from 'node:assert/strict';
import {slideDistance,slideStopTime,slideSpeedAfter} from '../src/core/frictionSlide.js';
test('frictionSlide',()=>{assert.ok(Math.abs(slideDistance(4.905,0.5)-2.4525)<1e-9);
assert.ok(Math.abs(slideStopTime(4.905,0.5)-1)<1e-9);
assert.equal(slideSpeedAfter(3,0.5,100),0);});
