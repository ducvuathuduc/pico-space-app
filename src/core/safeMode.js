// Enter safe mode after repeated crashes inside a short window.
export function shouldSafeMode(crashTimestamps, nowMs, windowMs = 600000, limit = 3) {
  return crashTimestamps.filter(t => nowMs - t <= windowMs).length >= limit;
}
