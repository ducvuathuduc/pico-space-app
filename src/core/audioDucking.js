// PicoSpace Gallery core utility — pure, unit-tested.
// Ducks ambient gallery audio under the audio-guide narration by a
// decibel amount, with smooth ramping instead of a hard volume cut.
export function dbToGain(db) { return Math.pow(10, db/20); }
export function duckedVolume(base, narrationActive, duckDb=-12) {
  const clamped=Math.min(1,Math.max(0,base));
  return narrationActive ? clamped*dbToGain(duckDb) : clamped;
}
export function rampVolume(current, target, dtSeconds, ratePerSecond=2) {
  const step=Math.max(0,ratePerSecond)*Math.max(0,dtSeconds);
  if (current<target) return Math.min(target,current+step);
  return Math.max(target,current-step);
}
