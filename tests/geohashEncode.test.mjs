import test from 'node:test'; import assert from 'node:assert/strict';
import { geohashEncode, geohashDecode } from '../src/core/geohashEncode.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('geohashEncode', () => {
// Wikipedia worked example.
assert.equal(geohashEncode(57.64911, 10.40744, 11), 'u4pruydqqvj');
const centre = geohashDecode('u4pruydqqvj');
approx(centre.lat, 57.64911, 0.001);
approx(centre.lon, 10.40744, 0.001);
const round = geohashDecode(geohashEncode(10.7769, 106.7009, 9));
approx(round.lat, 10.7769, 0.001);
approx(round.lon, 106.7009, 0.001);
assert.throws(() => geohashDecode('a'), RangeError);
});
