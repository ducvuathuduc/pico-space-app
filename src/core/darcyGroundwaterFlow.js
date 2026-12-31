// PicoSpace Gallery core utility — pure, unit-tested.
// Darcy's law: specific discharge q = K * (dh/dl); Q = q * A.
export const hydraulicGradient=(headDropM,flowLengthM)=>headDropM/flowLengthM;
export const specificDischarge=(hydraulicConductivity,gradient)=>
  hydraulicConductivity*gradient;
export const volumetricFlow=(hydraulicConductivity,areaM2,gradient)=>
  hydraulicConductivity*areaM2*gradient;
