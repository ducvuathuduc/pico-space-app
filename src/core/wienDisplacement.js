// PicoSpace Gallery core utility — pure, unit-tested.
// Wien's law: lambda_peak * T = 2.897771955e-3 m*K.
export const WIEN_CONSTANT=2.897771955e-3;
export const peakWavelengthM=(temperatureK)=>WIEN_CONSTANT/temperatureK;
export const peakWavelengthNm=(temperatureK)=>peakWavelengthM(temperatureK)*1e9;
export const temperatureFromPeakNm=(peakNm)=>WIEN_CONSTANT/(peakNm*1e-9);
