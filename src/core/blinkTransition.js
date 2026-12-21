// PicoSpace Gallery core utility — pure, unit-tested.
// Blink/fade transition for teleport locomotion: fade to black, move
// at the midpoint, fade back — reduces vection discomfort.
export function blinkOpacity(elapsedMs, durationMs=300) {
  if (!(durationMs>0)) throw new RangeError('duration must be positive');
  const t=Math.min(1,Math.max(0,elapsedMs/durationMs));
  return t<0.5 ? t*2 : (1-t)*2; // 0 -> 1 (black) -> 0
}
export function blinkPhase(elapsedMs, durationMs=300) {
  if (elapsedMs<=0) return 'idle';
  if (elapsedMs<durationMs/2) return 'fading-out';
  if (elapsedMs<durationMs) return 'fading-in';
  return 'done';
}
export function shouldMoveAt(elapsedMs, durationMs=300) {
  return elapsedMs>=durationMs/2;
}
