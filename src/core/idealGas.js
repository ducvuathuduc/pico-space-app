// PicoSpace Gallery core utility — pure, unit-tested.
// Ideal gas law PV=nRT.
export const GAS_CONSTANT=8.314462618;
export const gasPressure=(n,tempK,volM3)=>n*GAS_CONSTANT*tempK/volM3;
export const gasVolume=(n,tempK,pressurePa)=>n*GAS_CONSTANT*tempK/pressurePa;
export const gasMoles=(pressurePa,volM3,tempK)=>pressurePa*volM3/(GAS_CONSTANT*tempK);
export const gasTemperature=(pressurePa,volM3,n)=>pressurePa*volM3/(n*GAS_CONSTANT);
