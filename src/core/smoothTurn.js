// PicoSpace Gallery core utility — pure, unit-tested.
// Acceleration-limited smooth turn: angular velocity ramps toward the
// thumbstick target instead of jumping, which most visitors tolerate
// better than instant constant-rate turning.
export function smoothTurnVelocity(current, target, accelDegPerSec2, dtSeconds) {
  const maxDelta=Math.max(0,accelDegPerSec2)*Math.max(0,dtSeconds);
  const delta=target-current;
  if (Math.abs(delta)<=maxDelta) return target;
  return current+Math.sign(delta)*maxDelta;
}
export function turnAngleStep(velocityDegPerSec, dtSeconds) {
  return velocityDegPerSec*Math.max(0,dtSeconds);
}
