// PicoSpace Gallery core utility — pure, unit-tested.
// DAC LSB=Vref/2^N; output code*LSB; quantization SNR 6.02N+1.76 dB.
export const dacLsb=(vref,bits)=>vref/2**bits;
export const dacOutput=(code,vref,bits)=>code*dacLsb(vref,bits);
export const quantizationSnrDb=(bits)=>6.02*bits+1.76;
