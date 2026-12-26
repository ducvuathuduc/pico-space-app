import test from 'node:test'; import assert from 'node:assert/strict';
import {groundDistance,mapDistance,scaleDenominator,groundArea} from '../src/core/mapScale.js';
test('mapScale',()=>{assert.equal(groundDistance(2,50000),100000);assert.equal(mapDistance(100000,50000),2);assert.equal(scaleDenominator(2,100000),50000);assert.equal(groundArea(1,1000),1000000);});
