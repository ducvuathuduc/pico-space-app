import test from 'node:test'; import assert from 'node:assert/strict';
import {distortRadius,distortPoint} from '../src/core/lensDistortion.js';
test('lensDistortion',()=>{assert.equal(distortRadius(1,0),1);
assert.ok(Math.abs(distortRadius(1,0.1)-1.1)<1e-12);
assert.deepEqual(distortPoint({x:0,y:0},0.5),{x:0,y:0});
assert.ok(Math.abs(distortPoint({x:1,y:0},0.1).x-1.1)<1e-12);});
