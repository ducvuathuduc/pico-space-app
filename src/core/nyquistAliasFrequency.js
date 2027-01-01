// PicoSpace Gallery core utility — pure, unit-tested.
// A tone above Nyquist folds to |f - k fs| with k = round(f/fs), landing in
 // [0, fs/2]. Sampling must exceed twice the highest signal frequency.
export const nyquistFrequencyHz=(sampleRateHz)=>sampleRateHz/2;
export const aliasFrequencyHz=(frequencyHz,sampleRateHz)=>
  Math.abs(frequencyHz-Math.round(frequencyHz/sampleRateHz)*sampleRateHz);
export const minSampleRateHz=(maxFrequencyHz)=>2*maxFrequencyHz;
