// PicoSpace Gallery core utility — pure, unit-tested.
// Basic oscillator waveforms, phase in cycles [0,1).
export function waveformSample(type,phase){const p=((phase%1)+1)%1;
switch(type){case 'sine':return Math.sin(2*Math.PI*p);case 'square':return p<0.5?1:-1;
case 'triangle':return p<0.5?4*p-1:3-4*p;case 'sawtooth':return 2*p-1;default:return 0;}}
