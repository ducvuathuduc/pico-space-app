// PicoSpace Gallery core utility — pure, unit-tested.
// Quadratic drag: F = 0.5 * rho * v^2 * Cd * A (newtons).
export const dragForce = (rho, speedMs, cd, areaM2) => {
  if (!(rho > 0 && cd >= 0 && areaM2 >= 0)) throw new RangeError('rho > 0, cd/area >= 0');
  return 0.5 * rho * speedMs ** 2 * cd * areaM2;
};
export const dragPower = (rho, speedMs, cd, areaM2) =>
  dragForce(rho, speedMs, cd, areaM2) * speedMs;
// Speed where drag balances weight.
export const terminalVelocity = (massKg, rho, cd, areaM2) =>
  Math.sqrt((2 * massKg * 9.81) / (rho * cd * areaM2));
