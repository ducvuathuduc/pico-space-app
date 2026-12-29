// PicoSpace Gallery core utility — pure, unit-tested.
const C = 299792458;
// Radius (m) of the nth Fresnel zone at a point d1/d2 metres from the ends
// of a radio link at freqHz.
export const fresnelZoneRadiusM = (freqHz, d1M, d2M, zone = 1) => {
  const lambda = C / freqHz;
  return Math.sqrt(zone * lambda * d1M * d2M / (d1M + d2M));
};
// Common rule: keep 60% of the first zone clear of obstructions.
export const fresnelClearanceM = (freqHz, d1M, d2M) =>
  0.6 * fresnelZoneRadiusM(freqHz, d1M, d2M, 1);
export const wavelengthM = (freqHz) => C / freqHz;
