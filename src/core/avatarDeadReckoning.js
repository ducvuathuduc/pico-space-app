// PicoSpace Gallery core utility — pure, unit-tested.
// Dead reckoning for remote visitor avatars between network updates:
// extrapolate position from last velocity, capped so a stalled peer
// does not drift through walls.
export function predictAvatarPosition(pos, vel, dtSeconds, maxDt=0.25) {
  const dt=Math.min(Math.max(0,dtSeconds),maxDt);
  return pos.map((v,i)=>v+vel[i]*dt);
}
export function predictionError(predicted, actual) {
  return Math.hypot(...predicted.map((v,i)=>v-actual[i]));
}
export function needsCorrection(predicted, actual, threshold=0.15) {
  return predictionError(predicted,actual)>threshold;
}
