// PicoSpace Gallery core utility — pure, unit-tested.
// Map scale distance conversions.
export const groundDistance=(mapDistance,scaleDenominator)=>mapDistance*scaleDenominator;
export const mapDistance=(ground,scaleDenominator)=>ground/scaleDenominator;
export const scaleDenominator=(mapDistance,ground)=>ground/mapDistance;
export const groundArea=(mapArea,scaleDenominator)=>mapArea*scaleDenominator**2;
