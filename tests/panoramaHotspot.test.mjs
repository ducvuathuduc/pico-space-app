import test from 'node:test'; import assert from 'node:assert/strict';
import { yawPitchToUv, uvToYawPitch, hotspotVisible } from '../src/core/panoramaHotspot.js';
test('panoramaHotspot round-trips UV and gates by FOV', () => {
  assert.deepEqual(yawPitchToUv(0, 0), {u:0.5, v:0.5});
  const {u, v} = yawPitchToUv(1.2, -0.4);
  const back = uvToYawPitch(u, v);
  assert.ok(Math.abs(back.yaw-1.2) < 1e-9 && Math.abs(back.pitch+0.4) < 1e-9);
  assert.equal(hotspotVisible(0.2, 0, 0, 0, Math.PI/2), true);
  assert.equal(hotspotVisible(Math.PI, 0, 0, 0, Math.PI/2), false); // behind
});
