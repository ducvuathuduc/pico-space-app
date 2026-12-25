import test from 'node:test'; import assert from 'node:assert/strict';
import {volumeLitres,heaterWatts,waterChangeLitres} from '../src/core/aquariumVolume.js';
test('aquariumVolume',()=>{assert.equal(volumeLitres(100,40,50),200);assert.equal(heaterWatts(200),200);assert.equal(waterChangeLitres(200,25),50);});
