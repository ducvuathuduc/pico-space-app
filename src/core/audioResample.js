// PicoSpace Gallery core utility — pure, unit-tested.
// Linear-interpolation resampling for recorded voice-guide clips.
export function resampleLinear(samples,fromRate,toRate){if(fromRate<=0||toRate<=0)throw new RangeError('rate');
const outLength=Math.round(samples.length*toRate/fromRate);const out=new Array(outLength);
for(let i=0;i<outLength;i++){const pos=i*fromRate/toRate;const idx=Math.floor(pos);
const frac=pos-idx;const a=samples[Math.min(idx,samples.length-1)];
const b=samples[Math.min(idx+1,samples.length-1)];out[i]=a+(b-a)*frac;}return out;}
export function durationSeconds(sampleCount,rate){return sampleCount/rate;}
export function samplesForDuration(seconds,rate){return Math.round(seconds*rate);}
