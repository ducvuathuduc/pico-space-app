// PicoSpace Gallery core utility — pure, unit-tested.
// Euler critical buckling load P = pi^2 * E * I / (K * L)^2.
export const eulerCriticalLoadN = (kFactor, lengthM, youngsPa, inertiaM4) =>
  Math.PI ** 2 * youngsPa * inertiaM4 / (kFactor * lengthM) ** 2;
export const slendernessRatio = (kFactor, lengthM, radiusOfGyrationM) =>
  kFactor * lengthM / radiusOfGyrationM;
export const criticalStressPa = (criticalLoadN, areaM2) => criticalLoadN / areaM2;
export const radiusOfGyrationM = (inertiaM4, areaM2) => Math.sqrt(inertiaM4 / areaM2);
