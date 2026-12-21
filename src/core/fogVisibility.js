// PicoSpace Gallery core utility — pure, unit-tested.
// Linear fog factor + exponential transmittance for depth cueing in
// large virtual halls without hiding exhibits visitors walk toward.
export function fogFactor(distance, near, far) {
  if (!(far>near)) throw new RangeError('far must exceed near');
  return Math.min(1,Math.max(0,(distance-near)/(far-near)));
}
export function transmittance(distance, density) {
  return Math.exp(-Math.max(0,density)*Math.max(0,distance));
}
export function visibilityDistance(density, threshold=0.02) {
  if (!(density>0)) return Infinity;
  return -Math.log(threshold)/density;
}
