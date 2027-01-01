// PicoSpace Gallery core utility — pure, unit-tested.
// Ideal N-bit ADC: LSB = Vref/2^N, quantization noise LSB/sqrt(12),
 // full-scale sine SNR = 6.02 N + 1.76 dB.
export const adcLsbV=(referenceV,bits)=>referenceV/2**bits;
export const quantizationNoiseRmsV=(referenceV,bits)=>adcLsbV(referenceV,bits)/Math.sqrt(12);
export const idealAdcSnrDb=(bits)=>6.02*bits+1.76;
export const enobFromSnrDb=(snrDb)=>(snrDb-1.76)/6.02;
