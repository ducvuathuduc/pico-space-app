// PicoSpace Gallery core utility — pure, unit-tested.
// Goertzel algorithm: single-bin DFT magnitude for wake-tone detection.
export function goertzelMagnitude(samples,targetFreq,sampleRate){const n=samples.length;
const k=Math.round(n*targetFreq/sampleRate);const w=2*Math.PI*k/n;const coeff=2*Math.cos(w);
let s1=0,s2=0;for(const x of samples){const s=x+coeff*s1-s2;s2=s1;s1=s;}
return Math.sqrt(s1*s1+s2*s2-coeff*s1*s2);}
export function detectTone(samples,targetFreq,sampleRate,threshold){return goertzelMagnitude(samples,targetFreq,sampleRate)>threshold;}
