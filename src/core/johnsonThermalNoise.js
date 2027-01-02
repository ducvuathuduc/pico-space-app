// PicoSpace Gallery core utility — pure, unit-tested.
// Johnson-Nyquist noise Vrms=sqrt(4kTRB); available noise power kTB.
export const johnsonNoiseVrms=(t,r,b)=>Math.sqrt(4*1.380649e-23*t*r*b);
export const thermalNoisePower=(t,b)=>1.380649e-23*t*b;
