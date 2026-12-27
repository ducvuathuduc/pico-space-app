// PicoSpace Gallery core utility — pure, unit-tested.
// Rational method Q = C * i * A / 360 (i mm/h, A hectares, Q m3/s).
export const peakRunoffM3s = (runoffCoeff, intensityMmH, areaHa) =>
  runoffCoeff * intensityMmH * areaHa / 360;
export const runoffVolumeM3 = (rainfallMm, areaHa, runoffCoeff = 1) =>
  rainfallMm * areaHa * 10 * runoffCoeff;
export const runoffDepthMm = (runoffCoeff, rainfallMm) => runoffCoeff * rainfallMm;
export const requiredCoeffForPeak = (peakM3s, intensityMmH, areaHa) => {
  if (!(intensityMmH > 0 && areaHa > 0)) throw new RangeError('intensity and area must be > 0');
  return peakM3s * 360 / (intensityMmH * areaHa);
};
