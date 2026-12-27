// PicoSpace Gallery core utility — pure, unit-tested.
// Euler-Bernoulli beam deflections (P N, L m, E Pa, I m^4).
export const cantileverTipDeflectionM = (loadN, lengthM, youngsPa, inertiaM4) =>
  loadN * lengthM ** 3 / (3 * youngsPa * inertiaM4);
export const simplySupportedCentreDeflectionM = (loadN, lengthM, youngsPa, inertiaM4) =>
  loadN * lengthM ** 3 / (48 * youngsPa * inertiaM4);
export const cantileverMaxMomentNm = (loadN, lengthM) => loadN * lengthM;
export const simplySupportedMaxMomentNm = (loadN, lengthM) => loadN * lengthM / 4;
