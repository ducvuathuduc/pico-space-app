// PicoSpace Gallery core utility — pure, unit-tested.
// Hydraulic power P = rho * g * Q * H.
export const hydraulicPowerW = (densityKgM3, flowM3s, headM, g = 9.81) =>
  densityKgM3 * g * flowM3s * headM;
export const shaftPowerW = (hydraulicW, efficiency) => {
  if (!(efficiency > 0 && efficiency <= 1)) throw new RangeError('efficiency must be in (0, 1]');
  return hydraulicW / efficiency;
};
export const headFromPressureM = (pressurePa, densityKgM3 = 1000, g = 9.81) =>
  pressurePa / (densityKgM3 * g);
export const flowFromPowerM3s = (hydraulicW, densityKgM3, headM, g = 9.81) =>
  hydraulicW / (densityKgM3 * g * headM);
