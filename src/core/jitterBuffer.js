// PicoSpace Gallery core utility — pure, unit-tested.
// Sizes the voice jitter buffer for shared gallery sessions from
// measured network jitter: enough to absorb spikes, capped so
// conversation does not feel laggy.
export function recommendedBufferMs(jitterMs, baseMs=40) {
  const wanted=baseMs+3*Math.max(0,jitterMs);
  return Math.min(300,Math.max(40,Math.round(wanted)));
}
export function bufferHealth(bufferedMs, targetMs) {
  if (bufferedMs<targetMs*0.5) return 'starving';
  if (bufferedMs>targetMs*2) return 'bloated';
  return 'healthy';
}
