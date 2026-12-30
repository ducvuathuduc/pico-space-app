// PicoSpace Gallery core utility — pure, unit-tested.
// Parabolic dish gain G = eta (pi D / lambda)^2; beamwidth approx 70 lambda/D deg.
export const dishGainLinear = (diameterM, wavelengthM, efficiency=0.65) =>
  efficiency*Math.pow(Math.PI*diameterM/wavelengthM,2);
export const dishGainDbi = (diameterM, wavelengthM, efficiency=0.65) =>
  10*Math.log10(dishGainLinear(diameterM,wavelengthM,efficiency));
export const dishBeamwidthDeg = (diameterM, wavelengthM) => 70*wavelengthM/diameterM;
export const wavelengthM = (freqHz) => 299792458/freqHz;
