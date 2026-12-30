// PicoSpace Gallery core utility — pure, unit-tested.
// Helical compression spring rate k = G d^4 / (8 D^3 N) (N/m, SI inputs).
export const springRateNm = (shearModulusPa, wireDiaM, meanCoilDiaM, activeCoils) =>
  shearModulusPa*Math.pow(wireDiaM,4)/(8*Math.pow(meanCoilDiaM,3)*activeCoils);
// Deflection under load and stored energy.
export const springDeflectionM = (forceN, rateNm) => forceN/rateNm;
export const springEnergyJ = (forceN, deflectionM) => 0.5*forceN*deflectionM;
// Spring index C = D/d (typical design range about 4..12).
export const springIndex = (meanCoilDiaM, wireDiaM) => meanCoilDiaM/wireDiaM;
