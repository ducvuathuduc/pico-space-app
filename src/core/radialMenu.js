// PicoSpace Gallery core utility — pure, unit-tested.

// Radial (pie) menu maths for thumbstick selection: sector 0 is centred on
// angle 0, and a centre deadzone means "no selection" instead of jitter.
export function sectorAt(angle, radius, count, deadzone = 0.25) {
  if (!Number.isInteger(count) || count < 2) throw new RangeError('count must be an integer >= 2');
  if (radius < deadzone) return -1;
  const t = Math.PI * 2, size = t / count;
  const norm = ((angle % t) + t) % t;
  return Math.floor(((norm + size / 2) % t) / size);
}
export function sectorCenterAngle(index, count) {
  return (index / count) * Math.PI * 2;
}
export function stickAngle(x, y) {
  // Screen-style stick (y up) to maths angle, matching sectorAt's input.
  return Math.atan2(y, x);
}
