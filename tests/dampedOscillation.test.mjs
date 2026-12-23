import test from 'node:test'; import assert from 'node:assert/strict';
import {dampedValue,dampingRatio,isUnderdamped} from '../src/core/dampedOscillation.js';
test('dampedOscillation',()=>{assert.equal(dampedValue(2,0.5,3,0),2);
assert.ok(Math.abs(dampedValue(1,0,Math.PI,1)+1)<1e-12);
assert.equal(dampingRatio(2,4,1),0.5);assert.equal(isUnderdamped(2,4,1),true);});
