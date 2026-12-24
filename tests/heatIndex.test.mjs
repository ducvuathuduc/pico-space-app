import test from 'node:test'; import assert from 'node:assert/strict';
import {heatIndexF,windChillF,feelsLikeF} from '../src/core/heatIndex.js';
test('heatIndex',()=>{assert.ok(Math.abs(heatIndexF(90,70)-105.9)<1);
assert.equal(heatIndexF(70,90),70);
assert.ok(Math.abs(windChillF(30,20)-17.4)<1);
assert.equal(windChillF(60,20),60);
assert.ok(feelsLikeF(90,70,5)>90);});
