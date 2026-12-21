// PicoSpace Gallery core utility — pure, unit-tested.
// Voice-activity detector with hangover frames so spatial-chat audio
// does not chop syllables when volume dips between words.
export function createVoiceActivity({threshold=0.02, hangoverFrames=5}={}) {
  let hangover=0;
  return {
    update(rms) {
      if (rms>=threshold) { hangover=hangoverFrames; return true; }
      if (hangover>0) { hangover--; return true; }
      return false;
    },
    reset() { hangover=0; },
  };
}
export function rmsLevel(samples) {
  if (!samples.length) return 0;
  return Math.sqrt(samples.reduce((s,v)=>s+v*v,0)/samples.length);
}
