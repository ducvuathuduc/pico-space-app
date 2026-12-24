import test from 'node:test'; import assert from 'node:assert/strict';
import {maxHeartRate,heartRateZones,zoneForBpm} from '../src/core/heartRateZones.js';
test('heartRateZones',()=>{assert.equal(maxHeartRate(30),190);
const zones=heartRateZones(30,60);assert.equal(zones.length,5);
assert.equal(zones[0].min,125);assert.equal(zones[4].max,190);
assert.equal(zoneForBpm(130,30,60),1);assert.equal(zoneForBpm(185,30,60),5);});
