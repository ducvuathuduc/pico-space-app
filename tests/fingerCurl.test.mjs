import test from 'node:test'; import assert from 'node:assert/strict';
import { jointAngle, fingerCurl, isFist } from '../src/core/fingerCurl.js';
test('fingerCurl: straight is 0, right-angle bend is partial, fist detected', () => {
  assert.ok(Math.abs(jointAngle([0,0,0],[1,0,0],[2,0,0])-Math.PI)<1e-9);
  assert.equal(fingerCurl([0,0,0],[1,0,0],[2,0,0]), 0);
  const bent=fingerCurl([0,0,0],[1,0,0],[1,1,0]);
  assert.ok(bent>0.5 && bent<0.75);
  assert.equal(isFist([0.9,0.8,0.75,0.85]), true);
  assert.equal(isFist([0.9,0.2,0.8]), false);
  assert.throws(()=>jointAngle([0,0,0],[0,0,0],[1,0,0]), RangeError);
});
