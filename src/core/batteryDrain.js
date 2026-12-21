// PicoSpace Gallery core utility — pure, unit-tested.
// Estimates remaining session time from headset battery percentage and
// observed drain rate, so long tours can warn before shutdown.
export function estimateSessionMinutes(percent, drainPerHour) {
  if (!(drainPerHour>0)) return Infinity;
  return (Math.min(100,Math.max(0,percent))/drainPerHour)*60;
}
export function projectedPercent(percent, drainPerHour, minutes) {
  return Math.max(0, percent - drainPerHour*(minutes/60));
}
export function batteryWarning(percent, tourMinutes, drainPerHour) {
  return projectedPercent(percent,drainPerHour,tourMinutes) < 15;
}
