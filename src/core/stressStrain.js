// PicoSpace Gallery core utility — pure, unit-tested.
// Uniaxial stress/strain and Young's modulus.
export const stressPa = (forceN, areaM2) => forceN / areaM2;
export const strain = (elongation, originalLength) => elongation / originalLength;
export const youngsModulusPa = (stress, strainValue) => stress / strainValue;
export const safetyFactor = (yieldStressPa, workingStressPa) => yieldStressPa / workingStressPa;
export const elongationM = (forceN, lengthM, areaM2, youngsPa) =>
  forceN * lengthM / (areaM2 * youngsPa);
