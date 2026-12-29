// PicoSpace Gallery core utility — pure, unit-tested.
// Greedy maximum set of non-overlapping intervals [start, end].
// Returns the chosen intervals sorted by end time.
export const activitySelection = (intervals) => {
  const sorted = [...intervals].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const chosen = [];
  let lastEnd = -Infinity;
  for (const iv of sorted)
    if (iv[0] >= lastEnd) { chosen.push(iv); lastEnd = iv[1]; }
  return chosen;
};
export const maxActivities = (intervals) => activitySelection(intervals).length;
// Minimum rooms needed so no room hosts overlapping intervals (sweep line).
export const minRooms = (intervals) => {
  const events = intervals.flatMap(([s, e]) => [[s, 1], [e, -1]])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let cur = 0, peak = 0;
  for (const [, delta] of events) { cur += delta; peak = Math.max(peak, cur); }
  return peak;
};
