import test from 'node:test'; import assert from 'node:assert/strict';
import { sunAngles, daylightFactor } from '../src/core/sunPosition.js';
test('sunPosition peaks at noon and is night at midnight', () => {
  const noon=sunAngles(12);
  assert.ok(Math.abs(noon.elevationDeg-65)<1e-9); assert.equal(noon.azimuthDeg,180);
  assert.equal(sunAngles(6).isDay,false);
  assert.ok(sunAngles(9).elevationDeg>0 && sunAngles(9).azimuthDeg===135);
  assert.equal(daylightFactor(0),0);
  assert.ok(daylightFactor(12)>0.9);
});
