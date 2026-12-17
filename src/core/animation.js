// Animation phase helpers (pure logic) shared by scene exhibits.
// Reduced motion is a scale factor, not a separate code path: 0 freezes
// bob/spin while selection damping (layout.damp) still eases feedback.
export function motionScale(reducedMotion) { return reducedMotion ? 0 : 1; }
export function bobOffset(t, phase, amplitude, scale = 1) {
  return Math.sin(t * 1.15 + phase) * amplitude * scale || 0;
}
export function spinDelta(dt, spinSpeed, boost, scale = 1) {
  return Math.max(dt, 0) * spinSpeed * boost * scale || 0;
}
export function pulse(t, phase, base, amount, scale = 1) {
  return base + Math.sin(t * 2 + phase) * amount * scale;
}
