import test from 'node:test'; import assert from 'node:assert/strict';
import {haversineKm,bearingDeg,nearestVenue} from '../src/core/haversine.js';
test('haversine',()=>{assert.ok(Math.abs(haversineKm({lat:0,lon:0},{lat:0,lon:1})-111.195)<0.01);
assert.equal(haversineKm({lat:10,lon:106},{lat:10,lon:106}),0);
assert.ok(Math.abs(bearingDeg({lat:0,lon:0},{lat:1,lon:0}))<1e-9);
assert.ok(Math.abs(bearingDeg({lat:0,lon:0},{lat:0,lon:1})-90)<1e-9);
const r=nearestVenue({lat:0,lon:0},[{id:'far',lat:0,lon:2},{id:'near',lat:0,lon:0.5}]);assert.equal(r.venue.id,'near');});
