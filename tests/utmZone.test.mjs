import test from 'node:test'; import assert from 'node:assert/strict';
import { utmZoneNumber, utmCentralMeridianDeg, utmLatitudeBand } from '../src/core/utmZone.js';
test('utmZone', () => {
// Ho Chi Minh City ~106.66E is UTM zone 48, central meridian 105E.
assert.equal(utmZoneNumber(106.66),48);
assert.equal(utmCentralMeridianDeg(48),105);
assert.equal(utmZoneNumber(-180),1);
assert.equal(utmZoneNumber(180),60);
// HCMC latitude ~10.76N is band P (8..16N).
assert.equal(utmLatitudeBand(10.76),'P');
assert.equal(utmLatitudeBand(90),null);
});
