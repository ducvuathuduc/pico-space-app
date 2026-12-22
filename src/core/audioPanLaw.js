// PicoSpace Gallery core utility — pure, unit-tested.
// Constant-power stereo panning for narration/exhibit audio placed by
// azimuth relative to the visitor's head.
export function constantPowerPan(pan) {
  const clamped = Math.max(-1, Math.min(1, pan));
  const angle = ((clamped + 1) * Math.PI) / 4;
  return { left: Math.cos(angle), right: Math.sin(angle) };
}
export function panFromAzimuth(azimuthDeg) {
  return Math.max(-1, Math.min(1, Math.sin((azimuthDeg * Math.PI) / 180)));
}
