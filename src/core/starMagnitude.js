// PicoSpace Gallery core utility — pure, unit-tested.
// Flux ratio from magnitude difference: F1/F2 = 10^(-0.4 (m1 - m2)).
export const fluxRatio = (m1, m2) => 10 ** (-0.4 * (m1 - m2));
export const distanceModulus = (distancePc) => 5 * Math.log10(distancePc / 10);
export const absoluteMagnitude = (apparent, distancePc) => apparent - distanceModulus(distancePc);
export const apparentMagnitude = (absolute, distancePc) => absolute + distanceModulus(distancePc);
export const distanceFromModulus = (modulus) => 10 ** (modulus / 5 + 1);
