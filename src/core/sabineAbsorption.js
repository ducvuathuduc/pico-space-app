// PicoSpace Gallery core utility — pure, unit-tested.
// Sabine: RT60 = 0.161 * V / A (V m^3, A sabins m^2).
export const rt60Sabine = (volumeM3, absorptionSabins) => {
  if (!(volumeM3 > 0 && absorptionSabins > 0)) throw new RangeError('inputs must be > 0');
  return (0.161 * volumeM3) / absorptionSabins;
};
export const requiredAbsorption = (volumeM3, targetRt60) => (0.161 * volumeM3) / targetRt60;
// Total absorption from [areaM2, coefficient] surface pairs.
export const absorptionArea = (surfaces) =>
  surfaces.reduce((sum, [area, coeff]) => sum + area * coeff, 0);
