// PicoSpace Gallery core utility — pure, unit-tested.
// Stall speed (m/s): Vs = sqrt(2W / (rho * S * CLmax)), W in newtons.
export const stallSpeedMs = (weightN, rho, wingAreaM2, clMax) => {
  if (!(weightN > 0 && rho > 0 && wingAreaM2 > 0 && clMax > 0)) throw new RangeError('inputs must be > 0');
  return Math.sqrt((2 * weightN) / (rho * wingAreaM2 * clMax));
};
export const msToKnots = (ms) => ms * 1.94384;
export const wingLoading = (weightN, wingAreaM2) => weightN / wingAreaM2;
// Approach speed rule of thumb: 1.3 * Vs.
export const approachSpeedMs = (weightN, rho, wingAreaM2, clMax) =>
  1.3 * stallSpeedMs(weightN, rho, wingAreaM2, clMax);
