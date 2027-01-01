// PicoSpace Gallery core utility — pure, unit-tested.
// Hall voltage VH = I B / (n q t) for a slab of thickness t; RH = 1/(n q),
 // negative for electron conduction.
export const ELEMENTARY_CHARGE=1.602176634e-19;
export const hallVoltageV=(currentA,fieldT,carrierDensityPerM3,thicknessM)=>
  currentA*fieldT/(carrierDensityPerM3*ELEMENTARY_CHARGE*thicknessM);
export const hallCoefficientM3PerC=(carrierDensityPerM3,chargeSign=1)=>
  chargeSign/(carrierDensityPerM3*ELEMENTARY_CHARGE);
export const carrierDensityFromHallCoefficient=(hallCoefficient)=>
  1/(Math.abs(hallCoefficient)*ELEMENTARY_CHARGE);
