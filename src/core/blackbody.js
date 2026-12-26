// PicoSpace Gallery core utility — pure, unit-tested.
// Wien peak wavelength and Stefan-Boltzmann power.
export const WIEN_CONSTANT=2.897771955e-3;
export const STEFAN_BOLTZMANN=5.670374419e-8;
export const peakWavelength=(tempK)=>WIEN_CONSTANT/tempK;
export const radiatedPowerPerArea=(tempK)=>STEFAN_BOLTZMANN*tempK**4;
export const radiatedPower=(tempK,areaM2,emissivity=1)=>emissivity*radiatedPowerPerArea(tempK)*areaM2;
