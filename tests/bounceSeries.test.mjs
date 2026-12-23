import test from 'node:test'; import assert from 'node:assert/strict';
import {bounceHeights,bounceSpeed} from '../src/core/bounceSeries.js';
test('bounceSeries',()=>{assert.deepEqual(bounceHeights(100,0.5,3),[25,6.25,1.5625]);
assert.ok(Math.abs(bounceSpeed(5,1)-Math.sqrt(98.1))<1e-9);});
