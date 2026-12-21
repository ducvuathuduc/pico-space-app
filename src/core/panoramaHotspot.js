// PicoSpace Gallery core utility — pure, unit-tested.

// 360° panorama hotspots: yaw/pitch <-> equirectangular UV, plus whether a
// hotspot falls inside the visitor's current field of view.
export function yawPitchToUv(yaw, pitch) {
  const u = ((yaw/(Math.PI*2) + 0.5) % 1 + 1) % 1;
  const v = Math.min(1, Math.max(0, 0.5 - pitch/Math.PI));
  return { u, v };
}
export function uvToYawPitch(u, v) {
  return { yaw: (u - 0.5) * Math.PI*2, pitch: (0.5 - v) * Math.PI };
}
export function angularSeparation(yaw1, pitch1, yaw2, pitch2) {
  const c = Math.sin(pitch1)*Math.sin(pitch2)
    + Math.cos(pitch1)*Math.cos(pitch2)*Math.cos(yaw1-yaw2);
  return Math.acos(Math.min(1, Math.max(-1, c)));
}
export function hotspotVisible(yaw, pitch, viewYaw, viewPitch, fovRad) {
  return angularSeparation(yaw, pitch, viewYaw, viewPitch) <= fovRad/2;
}
