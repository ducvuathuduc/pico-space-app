import test from 'node:test'; import assert from 'node:assert/strict';
import { crossTrackKm } from '../src/core/crossTrackDistance.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('crossTrackDistance', () => {
// Point on the equator path has zero cross-track error.
approx(crossTrackKm(0,45,0,0,0,90),0,1e-6);
// 1 degree north of an eastward equator path is about 111.2 km off track.
approx(Math.abs(crossTrackKm(1,45,0,0,0,90)),111.195,0.1);
});
