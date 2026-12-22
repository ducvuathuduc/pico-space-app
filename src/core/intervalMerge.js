// PicoSpace Gallery core utility — pure, unit-tested.
// Merge busy intervals and find free gaps: tour-guide scheduling and
// room-booking availability.
export function mergeIntervals(intervals) {
  const sorted = intervals
    .filter(([start, end]) => end > start)
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  return merged;
}
export function freeGaps(intervals, windowStart, windowEnd, minDuration = 0) {
  const gaps = [];
  let cursor = windowStart;
  for (const [start, end] of mergeIntervals(intervals)) {
    if (start > cursor && start - cursor >= minDuration)
      gaps.push([cursor, Math.min(start, windowEnd)]);
    cursor = Math.max(cursor, end);
    if (cursor >= windowEnd) break;
  }
  if (windowEnd - cursor >= minDuration && cursor < windowEnd) gaps.push([cursor, windowEnd]);
  return gaps.filter(([start, end]) => end > start);
}
