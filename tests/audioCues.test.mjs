import test from 'node:test'; import assert from 'node:assert/strict';
import {cueFrequency,cueSequence,gainForDistance} from '../src/core/audioCues.js';
test('pitch classes distinct, sequences rise/fall, gain attenuates',()=>{
  assert.ok(cueFrequency('torus')>cueFrequency('torusKnot'));
  assert.ok(Math.abs(cueFrequency('cone',12)-2*cueFrequency('cone'))<1e-9);
  const up=cueSequence('torus'); assert.ok(up[2]>up[0]);
  assert.ok(cueSequence('torus','clear')[2]<up[2]);
  assert.equal(gainForDistance(.5),1); assert.equal(gainForDistance(7),0);
  assert.throws(()=>cueFrequency('cube'));});
