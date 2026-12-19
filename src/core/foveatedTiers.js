// Resolution scale by gaze eccentricity for foveated rendering.
export function fovealScale(eccentricityDeg) {
  if (eccentricityDeg <= 10) return 1;
  if (eccentricityDeg <= 25) return 0.7;
  if (eccentricityDeg <= 45) return 0.45;
  return 0.3;
}
export function pixelSavings(eccentricityDeg) {
  const s = fovealScale(eccentricityDeg);
  return +(1 - s * s).toFixed(4);
}
