// PicoSpace Gallery core utility — pure, unit-tested.
// Naive DFT magnitude spectrum for short voice-meter windows.
export function dftMagnitudes(samples){const n=samples.length;return Array.from({length:Math.floor(n/2)+1},(_,k)=>{
let re=0,im=0;for(let i=0;i<n;i++){const a=-2*Math.PI*k*i/n;re+=samples[i]*Math.cos(a);im+=samples[i]*Math.sin(a);}
return Math.hypot(re,im)/n;});}
export function dominantBin(samples){const m=dftMagnitudes(samples);return m.indexOf(Math.max(...m));}
