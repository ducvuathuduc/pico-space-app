// PicoSpace Gallery core utility — pure, unit-tested.
// Thin-walled cylinder: hoop stress pr/t, longitudinal pr/(2t).
export const hoopStressPa = (pressurePa, radiusM, thicknessM) => pressurePa*radiusM/thicknessM;
export const longitudinalStressPa = (pressurePa, radiusM, thicknessM) => pressurePa*radiusM/(2*thicknessM);
// Sphere membrane stress pr/(2t).
export const sphereStressPa = (pressurePa, radiusM, thicknessM) => pressurePa*radiusM/(2*thicknessM);
// Required thickness for an allowable hoop stress.
export const requiredThicknessM = (pressurePa, radiusM, allowablePa) => pressurePa*radiusM/allowablePa;
