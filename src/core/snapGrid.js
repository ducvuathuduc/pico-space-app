// PicoSpace Gallery core utility — pure, unit-tested.
// Snapping helpers so curators place exhibits on a tidy floor grid and
// rotate them in fixed steps instead of arbitrary float angles.
export function snapValue(value, step) {
  if (!(step>0)) throw new RangeError('step must be positive');
  return Math.round(value/step)*step;
}
export function snapPosition(pos, step) { return pos.map(v=>snapValue(v,step)); }
export function snapAngleDeg(angle, step=15) {
  const snapped=snapValue(angle, step);
  return ((snapped%360)+360)%360;
}
