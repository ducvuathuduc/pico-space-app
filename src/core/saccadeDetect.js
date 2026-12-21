// PicoSpace Gallery core utility — pure, unit-tested.
// Classifies eye movements from angular velocity for gaze analytics:
// fixations (reading a label), saccades (jumping between exhibits),
// and smooth pursuit (following a moving sculpture).
export function classifyEyeMovement(angularVelDegPerSec, durationMs=0) {
  const v=Math.abs(angularVelDegPerSec);
  if (v<30) return durationMs>=100?'fixation':'glance';
  if (v<100) return 'pursuit';
  return 'saccade';
}
export function fixationRate(events) {
  if (!events.length) return 0;
  return events.filter(e=>e==='fixation').length/events.length;
}
