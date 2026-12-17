import test from 'node:test'; import assert from 'node:assert/strict';
import {cardinal,bearingTo,relativeBearing,turnHint} from '../src/core/compass.js';
test('cardinal, bearing and turn hints',()=>{
  assert.equal(cardinal(0),'N'); assert.equal(cardinal(90),'E'); assert.equal(cardinal(-90),'W');
  assert.equal(bearingTo({x:0,z:0},{x:0,z:-1}),0);
  assert.equal(bearingTo({x:0,z:0},{x:1,z:0}),90);
  assert.equal(relativeBearing(350,10),20); assert.equal(turnHint(0,90),'right');
  assert.equal(turnHint(0,180),'behind'); assert.equal(turnHint(10,5),'ahead');});
