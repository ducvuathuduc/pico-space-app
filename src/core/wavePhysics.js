// PicoSpace Gallery core utility — pure, unit-tested.
// Wave speed, frequency, period and wavelength.
export const waveSpeed=(freqHz,wavelengthM)=>freqHz*wavelengthM;
export const wavelength=(speed,freqHz)=>speed/freqHz;
export const frequency=(speed,wavelengthM)=>speed/wavelengthM;
export const period=(freqHz)=>1/freqHz;
export const angularFrequency=(freqHz)=>2*Math.PI*freqHz;
