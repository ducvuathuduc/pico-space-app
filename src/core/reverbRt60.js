// PicoSpace Gallery core utility — pure, unit-tested.
// Sabine RT60 estimate and required absorption for a target decay,
// used to tune spatial-audio reverb per gallery room.
export function totalAbsorption(surfaces) {
  return surfaces.reduce((sum, s) => sum + s.areaM2 * s.absorption, 0);
}
export function sabineRt60(volumeM3, surfaces) {
  const absorption = totalAbsorption(surfaces);
  return absorption > 0 ? (0.161 * volumeM3) / absorption : Infinity;
}
export function requiredAbsorption(volumeM3, targetRt60) {
  if (targetRt60 <= 0) throw new Error('targetRt60 must be positive');
  return (0.161 * volumeM3) / targetRt60;
}
