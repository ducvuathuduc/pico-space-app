// PicoSpace Gallery core utility — pure, unit-tested.
// Deep-water dispersion: lambda = g T^2/(2 pi), phase speed c = lambda/T,
// group speed is half the phase speed.
export const G=9.81;
export const deepWaterWavelengthM=(periodS)=>G*periodS*periodS/(2*Math.PI);
export const phaseSpeedMs=(periodS)=>deepWaterWavelengthM(periodS)/periodS;
export const groupSpeedMs=(periodS)=>phaseSpeedMs(periodS)/2;
